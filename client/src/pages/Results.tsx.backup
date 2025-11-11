import { SectionCard } from "@/components/SectionCard";
import { MCQQuestion } from "@/components/MCQQuestion";
import { QuestionCard } from "@/components/QuestionCard";
import { SummaryCard } from "@/components/SummaryCard";
import { KeyTermsTable } from "@/components/KeyTermsTable";
import {
  BookOpen,
  List,
  Brain,
  CheckCircle2,
  Lightbulb,
  FileText,
  Sparkles,
  Zap,
  Star,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export default function Results() {
  const [, setLocation] = useLocation();

  const keyTerms = [
    {
      term: "Sound",
      definition: "A form of energy that travels as vibrations through a medium (solid, liquid, or gas). Sound requires a material medium to propagate.",
      example: "When you speak, your vocal cords vibrate and create sound waves in the air"
    },
    {
      term: "Amplitude",
      definition: "The maximum displacement of particles from their rest position in a wave. It determines the loudness of sound.",
      example: "Shouting has higher amplitude than whispering"
    },
    {
      term: "Frequency",
      definition: "The number of complete oscillations or vibrations per second, measured in Hertz (Hz). It determines the pitch of sound.",
      example: "A mosquito's buzz has high frequency (~500 Hz), while thunder has low frequency (~50 Hz)"
    },
    {
      term: "Wavelength",
      definition: "The distance between two consecutive compressions or rarefactions in a sound wave.",
      example: "High-pitched sounds have shorter wavelengths than low-pitched sounds"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-12">
      <div className="bg-card border-b sticky top-16 z-40 backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-xs">Grade 8</Badge>
                <Badge variant="outline" className="text-xs">Science</Badge>
                <Badge variant="outline" className="text-xs">CBSE</Badge>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">Sound</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation("/")}
                data-testid="button-new-topic"
              >
                New Topic
              </Button>
              <Button
                variant="default"
                size="sm"
                data-testid="button-export"
                onClick={() => console.log("Export clicked")}
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mt-8 space-y-8">
        <SectionCard title="Topic Overview" icon={BookOpen} defaultOpen={true}>
          <div className="space-y-4">
            <p className="text-base leading-relaxed">
              If you could see sound, it would look like ripples on water — energy moving, not the water itself! 
              Sound is a fascinating form of energy that travels through vibrations in matter, bringing us music, 
              speech, and the sounds of nature.
            </p>
            <div className="bg-primary/5 border-l-4 border-primary p-4 rounded-md">
              <p className="text-sm font-medium text-primary mb-1">Why is this important?</p>
              <p className="text-sm leading-relaxed">
                Understanding sound helps us explain how we hear, why thunder follows lightning, 
                how musical instruments work, and even how animals like bats navigate in the dark!
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Study Material" icon={FileText} defaultOpen={true}>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Main Idea
              </h3>
              <p className="text-base leading-relaxed bg-muted/50 p-4 rounded-md border">
                Sound is a form of mechanical energy that propagates through vibrations in a medium. 
                It cannot travel through a vacuum and requires particles to transfer energy from one location to another.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3">Detailed Explanation</h3>
              <div className="prose prose-sm dark:prose-invert max-w-none space-y-3">
                <p className="text-base leading-relaxed">
                  When an object vibrates, it creates disturbances in the surrounding medium (air, water, or solid). 
                  These disturbances travel as waves, compressing and expanding the particles in the medium.
                </p>
                <div className="bg-accent/30 p-4 rounded-md border">
                  <p className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-primary" />
                    Mnemonic: FAWL
                  </p>
                  <p className="text-sm">
                    <strong>F</strong>requency, <strong>A</strong>mplitude, <strong>W</strong>avelength, <strong>L</strong>oudness
                  </p>
                </div>
                <div className="bg-chart-1/10 p-4 rounded-md border border-chart-1/30">
                  <p className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Star className="h-4 w-4 text-chart-1" />
                    Fun Fact
                  </p>
                  <p className="text-sm">
                    Sound travels faster in solids than in liquids, and faster in liquids than in gases! 
                    In steel, sound travels at 5,960 m/s compared to just 340 m/s in air.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-chart-3" />
                Quick Recap
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Sound is a mechanical wave requiring a medium to travel</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Amplitude controls loudness, frequency controls pitch</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Speed of sound varies with medium and temperature</span>
                </li>
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Key Terms" icon={List} defaultOpen={true}>
          <KeyTermsTable terms={keyTerms} />
        </SectionCard>

        <SectionCard title="Practice & Assessment" icon={Brain} defaultOpen={true}>
          <Tabs defaultValue="understand" className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 gap-2 h-auto">
              <TabsTrigger value="remember" data-testid="tab-remember" className="text-xs sm:text-sm">
                Remember
              </TabsTrigger>
              <TabsTrigger value="understand" data-testid="tab-understand" className="text-xs sm:text-sm">
                Understand
              </TabsTrigger>
              <TabsTrigger value="apply" data-testid="tab-apply" className="text-xs sm:text-sm">
                Apply
              </TabsTrigger>
              <TabsTrigger value="analyze" data-testid="tab-analyze" className="text-xs sm:text-sm">
                Analyze
              </TabsTrigger>
            </TabsList>

            <TabsContent value="remember" className="space-y-4 mt-6">
              <div className="bg-muted/50 p-4 rounded-md border mb-4">
                <h4 className="font-semibold mb-2">Level 1: Recall</h4>
                <p className="text-sm text-muted-foreground">Basic concepts and definitions</p>
              </div>
              <QuestionCard
                questionNumber={1}
                type="short"
                question="Define sound."
                answer="Sound is a form of energy that travels as vibrations through a medium (solid, liquid, or gas). It is produced when an object vibrates and creates disturbances in the surrounding particles."
              />
              <QuestionCard
                questionNumber={2}
                type="short"
                question="What is the SI unit of frequency?"
                answer="The SI unit of frequency is Hertz (Hz), which represents one oscillation or cycle per second."
              />
            </TabsContent>

            <TabsContent value="understand" className="space-y-4 mt-6">
              <div className="bg-muted/50 p-4 rounded-md border mb-4">
                <h4 className="font-semibold mb-2">Level 2: Conceptual Understanding</h4>
                <p className="text-sm text-muted-foreground">Multiple choice questions to test your understanding</p>
              </div>
              <MCQQuestion
                questionNumber={1}
                question="What happens to the speed of sound when temperature increases?"
                options={[
                  "It increases",
                  "It decreases",
                  "It remains the same",
                  "It becomes zero"
                ]}
                correctAnswer={0}
                explanation="The speed of sound increases with temperature because higher temperature means particles have more kinetic energy and vibrate faster, allowing sound waves to travel more quickly."
              />
              <MCQQuestion
                questionNumber={2}
                question="In which medium does sound travel fastest?"
                options={[
                  "Air",
                  "Water",
                  "Steel",
                  "Vacuum"
                ]}
                correctAnswer={2}
                explanation="Sound travels fastest in steel (a solid) because particles in solids are closely packed, allowing vibrations to transfer energy more efficiently. Sound cannot travel in a vacuum."
              />
            </TabsContent>

            <TabsContent value="apply" className="space-y-4 mt-6">
              <div className="bg-muted/50 p-4 rounded-md border mb-4">
                <h4 className="font-semibold mb-2">Level 3: Application</h4>
                <p className="text-sm text-muted-foreground">Numerical problems and real-world scenarios</p>
              </div>
              <QuestionCard
                questionNumber={1}
                type="medium"
                question="A sound wave travels 340 meters in 2 seconds. Calculate its speed."
                answer={`Given:
Distance = 340 m
Time = 2 s

Formula: Speed = Distance / Time

Solution:
Speed = 340 m / 2 s
Speed = 170 m/s

Therefore, the speed of sound in this case is 170 m/s.`}
              />
            </TabsContent>

            <TabsContent value="analyze" className="space-y-4 mt-6">
              <div className="bg-muted/50 p-4 rounded-md border mb-4">
                <h4 className="font-semibold mb-2">Level 4: Analysis & Evaluation</h4>
                <p className="text-sm text-muted-foreground">Case-based and comparative reasoning</p>
              </div>
              <QuestionCard
                questionNumber={1}
                type="long"
                question="Why does sound travel faster in solids than in gases? Explain with molecular structure."
                answer={`Sound travels faster in solids than in gases due to the arrangement and proximity of particles:

1. Particle Arrangement:
   - In solids: Particles are tightly packed and closely bonded
   - In gases: Particles are far apart with weak interactions

2. Energy Transfer:
   - Solids: Vibrations transfer quickly between closely-packed particles
   - Gases: Particles must travel longer distances to collide and transfer energy

3. Elasticity:
   - Solids have higher elasticity, allowing them to return to original position quickly
   - This rapid restoration enables faster wave propagation

Example: Sound travels at ~5,960 m/s in steel but only ~340 m/s in air at room temperature.`}
              />
            </TabsContent>
          </Tabs>
        </SectionCard>

        <SectionCard title="Summary Cards" icon={Sparkles} defaultOpen={true} collapsible={false}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SummaryCard
              title="Concept Card"
              icon={Lightbulb}
              content="Sound is mechanical energy that travels through vibrations in a medium. It cannot travel through a vacuum."
            />
            <SummaryCard
              title="Memory Card"
              icon={Brain}
              content="FAWL - Frequency (pitch), Amplitude (loudness), Wavelength (distance), Loudness (intensity)"
            />
            <SummaryCard
              title="Example Card"
              icon={FileText}
              content="Thunder and lightning occur simultaneously, but we see lightning first because light travels much faster than sound (3×10⁸ m/s vs 340 m/s)"
            />
            <SummaryCard
              title="Revision Card"
              icon={CheckCircle2}
              content="Speed of sound: Solid > Liquid > Gas. Higher temperature = faster sound. Amplitude ≠ Pitch."
            />
            <SummaryCard
              title="Fun Fact Card"
              icon={Star}
              content="Astronauts in space can't hear each other speak even when close together because there's no air to carry sound waves!"
              colorClass="text-chart-1"
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
