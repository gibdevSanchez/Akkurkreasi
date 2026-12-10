import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Expand,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
    GLOBAL_COPY,
    SERVICES_COPY,
    TRAINING_NOTES,
    TRAINING_PROGRAMS,
    type TrainingProgram,
} from '@/data/akkur';
import { prefersReducedMotion, scrollState } from '@/lib/motion';

const RING_VERTEX = /* glsl */ `
    uniform float uBend;
    uniform float uCurve;
    varying vec2 vUv;

    void main() {
        vUv = uv;
        vec3 pos = position;
        float xNorm = (uv.x - 0.5) * 2.0;
        pos.z -= xNorm * xNorm * uCurve;
        pos.y += sin(uv.x * 3.14159265) * uBend * 0.14;
        pos.z += sin(uv.y * 3.14159265) * abs(uBend) * 0.12;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
`;

const RING_FRAGMENT = /* glsl */ `
    uniform sampler2D uTexture;
    uniform vec2 uImageRes;
    uniform vec2 uPlaneRes;
    uniform float uChromatic;
    uniform float uFocus;

    varying vec2 vUv;

    vec2 coverUv(vec2 uv, vec2 planeRes, vec2 imgRes) {
        float planeAspect = planeRes.x / max(planeRes.y, 0.001);
        float imgAspect = imgRes.x / max(imgRes.y, 0.001);
        vec2 ratio = vec2(
            min(planeAspect / imgAspect, 1.0),
            min(imgAspect / planeAspect, 1.0)
        );
        return vec2(
            uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            uv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );
    }

    float roundedBoxSDF(vec2 centerPos, vec2 size, float radius) {
        return length(max(abs(centerPos) - size + radius, 0.0)) - radius;
    }

    void main() {
        vec2 centered = (vUv - 0.5) * uPlaneRes;
        float radius = min(uPlaneRes.x, uPlaneRes.y) * 0.065;
        float dist = roundedBoxSDF(centered, uPlaneRes * 0.5, radius);
        float mask = 1.0 - smoothstep(-0.005, 0.007, dist);
        if (mask < 0.01) discard;

        vec2 uv = coverUv(vUv, uPlaneRes, uImageRes);
        float shift = clamp(uChromatic, 0.0, 0.022);

        float r = texture2D(uTexture, clamp(uv + vec2(shift, 0.0), 0.002, 0.998)).r;
        float g = texture2D(uTexture, clamp(uv, 0.002, 0.998)).g;
        float b = texture2D(uTexture, clamp(uv - vec2(shift, 0.0), 0.002, 0.998)).b;

        vec3 col = vec3(r, g, b);
        col *= mix(0.45, 1.04, uFocus);

        float rim = smoothstep(-0.02, -0.004, dist) * (1.0 - smoothstep(-0.004, 0.004, dist));
        col = mix(col, vec3(1.0), rim * mix(0.12, 0.36, uFocus));

        gl_FragColor = vec4(col, mask * mix(0.62, 1.0, uFocus));
    }
`;

export function WebGLCarousel3D() {
    const stageRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const [focusedIdx, setFocusedIdx] = useState(0);
    const [selectedProgram, setSelectedProgram] =
        useState<TrainingProgram | null>(null);

    const targetAngleRef = useRef(0);
    const currentAngleRef = useRef(0);
    const velocityAngleRef = useRef(0);

    useEffect(() => {
        if (
            typeof window === 'undefined' ||
            !stageRef.current ||
            !canvasRef.current
        ) {
            return;
        }

        const stage = stageRef.current;
        const canvas = canvasRef.current;
        const reduced = prefersReducedMotion();

        let renderer: THREE.WebGLRenderer | null = null;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
        camera.position.set(0, 0.15, 7.6);

        const count = TRAINING_PROGRAMS.length;
        const radius = Math.max(3.15, count * 0.42);
        const cardW = 1.72;
        const cardH = 2.34;
        const stepAngle = (Math.PI * 2) / count;

        const loader = new THREE.TextureLoader();
        const group = new THREE.Group();
        scene.add(group);

        const entries: {
            mesh: THREE.Mesh;
            material: THREE.ShaderMaterial;
            geo: THREE.BufferGeometry;
            tex: THREE.Texture;
            angle: number;
            program: TrainingProgram;
        }[] = [];

        TRAINING_PROGRAMS.forEach((program, idx) => {
            const angle = idx * stepAngle;
            const geo = new THREE.PlaneGeometry(cardW, cardH, 20, 20);
            const fallback = new THREE.DataTexture(
                new Uint8Array([28, 30, 36, 255]),
                1,
                1,
            );
            fallback.needsUpdate = true;

            const material = new THREE.ShaderMaterial({
                vertexShader: RING_VERTEX,
                fragmentShader: RING_FRAGMENT,
                transparent: true,
                side: THREE.DoubleSide,
                uniforms: {
                    uTexture: { value: fallback },
                    uImageRes: { value: new THREE.Vector2(3, 4) },
                    uPlaneRes: { value: new THREE.Vector2(cardW, cardH) },
                    uChromatic: { value: 0 },
                    uFocus: { value: 1 },
                    uBend: { value: 0 },
                    uCurve: { value: 0.16 },
                },
            });

            const tex = loader.load(program.image, (loaded) => {
                loaded.colorSpace = THREE.SRGBColorSpace;
                loaded.minFilter = THREE.LinearFilter;
                loaded.magFilter = THREE.LinearFilter;
                const img = loaded.image as HTMLImageElement | undefined;
                if (img && img.width && img.height) {
                    material.uniforms.uImageRes.value.set(
                        img.width,
                        img.height,
                    );
                }
                material.uniforms.uTexture.value = loaded;
            });

            const mesh = new THREE.Mesh(geo, material);
            mesh.position.set(
                Math.sin(angle) * radius,
                0,
                Math.cos(angle) * radius - radius,
            );
            mesh.rotation.y = angle;
            mesh.userData = { program, index: idx };

            group.add(mesh);
            entries.push({ mesh, material, geo, tex, angle, program });
        });

        const resize = () => {
            if (!renderer) {
                return;
            }
            const rect = stage.getBoundingClientRect();
            const w = Math.max(1, rect.width);
            const h = Math.max(1, rect.height);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.position.z = w < 640 ? 9.4 : 7.4;
            camera.updateProjectionMatrix();
        };

        resize();
        window.addEventListener('resize', resize);

        let isDragging = false;
        let dragStartX = 0;
        let dragMoved = 0;
        let lastPointerX = 0;
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        const onPointerDown = (event: PointerEvent) => {
            isDragging = true;
            dragStartX = event.clientX;
            lastPointerX = event.clientX;
            dragMoved = 0;
            stage.setPointerCapture(event.pointerId);
        };

        const onPointerMove = (event: PointerEvent) => {
            if (!isDragging) {
                return;
            }
            const dx = event.clientX - lastPointerX;
            lastPointerX = event.clientX;
            dragMoved += Math.abs(dx);
            const deltaAngle = dx * 0.0055;
            targetAngleRef.current += deltaAngle;
            velocityAngleRef.current = deltaAngle;
        };

        const onPointerUp = (event: PointerEvent) => {
            if (!isDragging) {
                return;
            }
            isDragging = false;
            try {
                stage.releasePointerCapture(event.pointerId);
            } catch {
                // ignore
            }

            if (dragMoved > 8) {
                const snapped =
                    Math.round(targetAngleRef.current / stepAngle) * stepAngle;
                targetAngleRef.current = snapped;
                return;
            }

            if (Math.abs(event.clientX - dragStartX) <= 8) {
                const rect = stage.getBoundingClientRect();
                pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
                pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
                raycaster.setFromCamera(pointer, camera);
                const hits = raycaster.intersectObjects(
                    entries.map((e) => e.mesh),
                );
                if (hits[0]?.object.userData?.program) {
                    const hitIdx = hits[0].object.userData.index as number;
                    const hitProgram = hits[0].object.userData
                        .program as TrainingProgram;
                    setSelectedProgram(hitProgram);
                    setFocusedIdx(hitIdx);
                }
            }
        };

        stage.addEventListener('pointerdown', onPointerDown);
        stage.addEventListener('pointermove', onPointerMove);
        stage.addEventListener('pointerup', onPointerUp);
        stage.addEventListener('pointercancel', onPointerUp);

        let rafId = 0;
        let lastIdxReported = 0;

        const animate = () => {
            const rect = stage.getBoundingClientRect();
            const isVisible =
                rect.bottom > -200 && rect.top < window.innerHeight + 200;

            if (isVisible && renderer) {
                if (!isDragging && !reduced) {
                    targetAngleRef.current -=
                        scrollState.smoothVelocity * 0.00028;
                }

                const diff = targetAngleRef.current - currentAngleRef.current;
                currentAngleRef.current += diff * 0.1;
                velocityAngleRef.current +=
                    (diff - velocityAngleRef.current) * 0.16;

                const normalizedIdx =
                    ((Math.round(-currentAngleRef.current / stepAngle) %
                        count) +
                        count) %
                    count;
                if (normalizedIdx !== lastIdxReported) {
                    lastIdxReported = normalizedIdx;
                    setFocusedIdx(normalizedIdx);
                }

                const spinIntensity =
                    Math.abs(velocityAngleRef.current) * 14 +
                    Math.abs(scrollState.smoothVelocity) * 0.004;

                entries.forEach((entry) => {
                    const worldAngle = entry.angle + currentAngleRef.current;
                    const x = Math.sin(worldAngle) * radius;
                    const z = Math.cos(worldAngle) * radius - radius;
                    const focus = Math.max(
                        0,
                        Math.pow((Math.cos(worldAngle) + 1) * 0.5, 2.2),
                    );

                    entry.mesh.position.set(
                        x,
                        (focus - 0.5) * 0.22,
                        z + focus * 0.45,
                    );
                    entry.mesh.rotation.y = worldAngle;
                    entry.mesh.rotation.z = THREE.MathUtils.clamp(
                        velocityAngleRef.current * -0.55,
                        -0.14,
                        0.14,
                    );
                    entry.mesh.scale.setScalar(0.84 + focus * 0.22);

                    entry.material.uniforms.uFocus.value = focus;
                    entry.material.uniforms.uBend.value = THREE.MathUtils.clamp(
                        velocityAngleRef.current * 4.5,
                        -1.2,
                        1.2,
                    );
                    entry.material.uniforms.uChromatic.value = Math.min(
                        0.02,
                        spinIntensity * 0.0045,
                    );
                });

                renderer.render(scene, camera);
            }

            rafId = window.requestAnimationFrame(animate);
        };

        rafId = window.requestAnimationFrame(animate);

        return () => {
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            stage.removeEventListener('pointerdown', onPointerDown);
            stage.removeEventListener('pointermove', onPointerMove);
            stage.removeEventListener('pointerup', onPointerUp);
            stage.removeEventListener('pointercancel', onPointerUp);
            entries.forEach(({ geo, material, tex }) => {
                geo.dispose();
                material.dispose();
                tex.dispose();
            });
            renderer?.dispose();
        };
    }, []);

    const stepCarousel = (dir: -1 | 1) => {
        const step = (Math.PI * 2) / TRAINING_PROGRAMS.length;
        targetAngleRef.current += dir * step;
    };

    const focusCard = (idx: number) => {
        const step = (Math.PI * 2) / TRAINING_PROGRAMS.length;
        targetAngleRef.current = -idx * step;
    };

    const activeProgram = TRAINING_PROGRAMS[focusedIdx] ?? TRAINING_PROGRAMS[0];

    return (
        <section
            id="program-pelatihan"
            data-theme="dark"
            className="relative overflow-hidden border-t border-white/20 bg-[#39B29A] px-5 py-20 text-white md:px-10 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <h2 className="display-tight text-[clamp(2.2rem,5vw,4.1rem)] font-medium">
                        {SERVICES_COPY.trainingProgramsHeading}
                    </h2>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            aria-label="Program sebelumnya"
                            onClick={() => stepCarousel(1)}
                            data-cursor="PREV"
                            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/12 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                        >
                            <ArrowLeft className="size-4" />
                        </button>
                        <button
                            type="button"
                            aria-label="Program berikutnya"
                            onClick={() => stepCarousel(-1)}
                            data-cursor="NEXT"
                            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/12 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                        >
                            <ArrowRight className="size-4" />
                        </button>
                    </div>
                </div>

                {/* Live Three.js 3D Cylindrical Carousel Stage */}
                <div
                    ref={stageRef}
                    data-cursor="DRAG"
                    className="relative mt-8 h-[370px] w-full cursor-grab overflow-hidden rounded-[2rem] border border-white/25 bg-[#2B947F] select-none active:cursor-grabbing sm:h-[430px] md:h-[min(500px,62svh)]"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                            background:
                                'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(255,255,255,0.16), transparent 72%)',
                        }}
                    />

                    <canvas
                        ref={canvasRef}
                        className="h-full w-full"
                        aria-label={SERVICES_COPY.trainingProgramsHeading}
                    />

                    {activeProgram && (
                        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-full border border-white/25 bg-[#247D6B]/88 px-5 py-3 backdrop-blur-xl md:inset-x-6 md:bottom-5">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-white/75">
                                    {activeProgram.index}
                                </span>
                                <h3 className="text-sm font-medium tracking-[-0.015em] text-white sm:text-base">
                                    {activeProgram.title}
                                </h3>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setSelectedProgram(activeProgram)
                                }
                                data-cursor="BUKA"
                                className="pointer-events-auto inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#16352F] transition-transform hover:scale-[1.03]"
                            >
                                <Expand className="size-3.5" />
                                <span>Lihat</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Exact 14 Program Buttons from services.md */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                    {TRAINING_PROGRAMS.map((program, idx) => (
                        <button
                            key={program.id}
                            type="button"
                            onClick={() => {
                                focusCard(idx);
                                setSelectedProgram(program);
                            }}
                            data-cursor="BUKA"
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                                idx === focusedIdx
                                    ? 'border-white bg-white text-[#16352F]'
                                    : 'border-white/25 bg-white/12 text-white/90 hover:border-white/60 hover:bg-white/20 hover:text-white'
                            }`}
                        >
                            <span className="font-mono text-[10px] opacity-70">
                                {program.index}
                            </span>
                            <span>{program.title}</span>
                        </button>
                    ))}
                </div>

                {/* Exact Verbatim "Keterangan :" from services.md */}
                <div className="mt-10 rounded-3xl border border-white/25 bg-[#2B947F]/80 p-6 md:p-8">
                    <h3 className="mb-4 text-sm font-semibold tracking-[-0.01em] text-white">
                        {SERVICES_COPY.notesHeading}
                    </h3>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {TRAINING_NOTES.map((note) => (
                            <li
                                key={note}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-white/90"
                            >
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-white" />
                                <span>{note}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Poster Lightbox Modal */}
            {selectedProgram && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedProgram.title}
                    onClick={() => setSelectedProgram(null)}
                    className="fixed inset-0 z-[80] flex items-center justify-center bg-[#16352F]/80 p-4 backdrop-blur-md md:p-8"
                >
                    <div
                        onClick={(event) => event.stopPropagation()}
                        data-lenis-prevent
                        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[2rem] border border-white/25 bg-[#39B29A] text-white shadow-2xl md:grid-cols-12"
                    >
                        <button
                            type="button"
                            aria-label="Tutup"
                            onClick={() => setSelectedProgram(null)}
                            className="absolute top-4 right-4 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#247D6B]/85 text-white transition-colors hover:bg-white hover:text-[#16352F]"
                        >
                            <X className="size-4" />
                        </button>

                        <div className="flex items-center justify-center bg-[#288B77] p-5 md:col-span-7">
                            <img
                                src={selectedProgram.image}
                                alt={selectedProgram.title}
                                className="max-h-[74vh] w-auto rounded-2xl object-contain shadow-xl"
                            />
                        </div>

                        <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
                            <div>
                                <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white">
                                    {selectedProgram.index}
                                </span>
                                <h3 className="display-tight mt-4 text-3xl font-medium">
                                    {selectedProgram.title}
                                </h3>

                                <div className="mt-6 space-y-2.5 border-t border-white/20 pt-5">
                                    <p className="text-xs font-semibold text-white">
                                        {SERVICES_COPY.notesHeading}
                                    </p>
                                    {TRAINING_NOTES.map((note) => (
                                        <p
                                            key={note}
                                            className="text-xs leading-relaxed text-white/90"
                                        >
                                            • {note}
                                        </p>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 flex flex-col gap-2.5">
                                <a
                                    href={GLOBAL_COPY.whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-[#16352F] transition-colors hover:bg-[#F1FBF8]"
                                >
                                    <span>Hubungi kami</span>
                                    <ArrowUpRight className="size-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
