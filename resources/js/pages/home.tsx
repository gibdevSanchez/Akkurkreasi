import { PinnedStoryShowcase } from '@/components/premotio/PinnedStoryShowcase';
import { PremotioLayout } from '@/components/premotio/PremotioLayout';
import { VelocityDistortionGallery } from '@/components/premotio/VelocityDistortionGallery';
import { WebGLPaperHero } from '@/components/premotio/WebGLPaperHero';
import { WebGLWarpTransition } from '@/components/premotio/WebGLWarpTransition';
import { HOME_COPY, HOME_TRAINING_PHOTOS } from '@/data/akkur';

export default function Home() {
    return (
        <PremotioLayout
            title={HOME_COPY.seoTitle}
            description={HOME_COPY.heroDescription}
        >
            {(ready) => (
                <>
                    <WebGLPaperHero ready={ready} />
                    <WebGLWarpTransition />
                    <PinnedStoryShowcase />
                    <VelocityDistortionGallery
                        id="kegiatan-pelatihan"
                        heading={HOME_COPY.trainingHeading}
                        description={HOME_COPY.trainingDescription}
                        photos={HOME_TRAINING_PHOTOS}
                        captionBelow="Pelatihan Video AI"
                    />
                </>
            )}
        </PremotioLayout>
    );
}
