import IconDownload from "@tabler/icons-react/icons/IconDownload";
import IconArrowUpRight from "@tabler/icons-react/icons/IconArrowUpRight";
import IconBrandGithub from "@tabler/icons-react/icons/IconBrandGithub";
import IconCpu from "@tabler/icons-react/icons/IconCpu";
import IconDeviceLaptop from "@tabler/icons-react/icons/IconDeviceLaptop";
import IconLayersIntersect from "@tabler/icons-react/icons/IconLayersIntersect";
import IconStack2 from "@tabler/icons-react/icons/IconStack2";
import { BenchmarkSlider } from "./benchmark-slider";
import { IntroLaptop } from "./intro-laptop";
import styles from "./home.module.css";

const modrinth = "https://modrinth.com/mod/metalrender";
const releases = `${modrinth}/versions`;
const gallery = `${modrinth}/gallery`;
const github = "https://github.com/webblepebbles/MetalRender";

const requirements = [
  { label: "Hardware", value: "Apple Silicon · M1 or newer", Icon: IconCpu },
  { label: "Operating system", value: "macOS 27.x", Icon: IconDeviceLaptop },
  { label: "Mod loader", value: "Fabric + Fabric API", Icon: IconStack2 },
];

const results = [
  { name: "MetalRender", fps: 294 },
  { name: "Mcopt", fps: 79 },
  { name: "Metallum", fps: 65 },
  { name: "Vanilla + FRAPI", fps: 27 },
  { name: "Sodium", fps: 26 },
];

export default function Home() {
  return (
    <div className={styles.site} id="top">
      <main>
        <IntroLaptop>
          <div className={styles.revealedPage}>
            <header className={styles.header}>
              <div className={styles.headerInner}>
                <a className={styles.brand} href="#top">
                  <span className={styles.brandMark}><IconLayersIntersect size={21} aria-hidden="true" /></span>
                  MetalRender
                </a>
                <nav className={styles.nav} aria-label="Main navigation">
                  <a href="#comparison">Performance</a>
                  <a href="#compatibility">Compatibility</a>
                  <a href="#install">Installation</a>
                </nav>
                <a className={styles.source} href={github}>
                  <IconBrandGithub size={19} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </header>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>A Fabric mod for Apple Silicon</p>
              <h1 id="hero-title">Minecraft.<br /><span>Rendered in Metal.</span></h1>
              <p className={styles.intro}>
                MetalRender brings Apple’s Metal graphics API to Minecraft Java Edition for smoother gameplay on Apple Silicon.
              </p>
              <div className={styles.actions}>
                <a className={styles.primary} href={releases}>
                  <IconDownload size={20} aria-hidden="true" />
                  Download on Modrinth
                </a>
                <a className={styles.secondary} href="#comparison">
                  Compare performance
                </a>
              </div>
            </div>
          </div>
        </IntroLaptop>

        <div className={styles.shell}>
          <section id="comparison" className={styles.comparison} aria-labelledby="comparison-title">
            <div className={styles.sectionLead}>
              <h2 id="comparison-title">How it compares.</h2>
              <p>Published FPS readings at 32 chunks of render distance and 5 chunks of simulation distance. The MetalRender run used v2.0.1.</p>
            </div>
            <div className={styles.comparisonPanels}>
              <BenchmarkSlider />
              <div className={styles.comparisonCopy}>
                <dl aria-label="Recorded frames per second">
                  {results.map(({ name, fps }) => (
                    <div className={styles.result} key={name}>
                      <dt>{name}</dt>
                      <dd>
                        <span className={styles.barTrack} aria-hidden="true">
                          <span style={{ width: `${fps / 3}%` }} />
                        </span>
                        <strong>{fps} FPS</strong>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className={styles.note}>
                  MetalRender used mesh shaders, indirect command buffers and MetalFX Spatial at 50%. Vanilla used the
                  Fabric Rendering API. These are readings from one scene with different renderer settings.
                  {" "}<a href={gallery}>See the benchmark gallery <IconArrowUpRight size={15} aria-hidden="true" /></a>
                </p>
              </div>
            </div>
          </section>

          <section id="compatibility" className={styles.compatibility} aria-labelledby="compatibility-title">
            <h2 id="compatibility-title">What you’ll need.</h2>
            <dl className={styles.requirements}>
              {requirements.map(({ label, value, Icon }) => (
                <div key={label} className={styles.requirement}>
                  <span className={styles.requirementIcon}><Icon size={21} aria-hidden="true" /></span>
                  <div><dt>{label}</dt><dd>{value}</dd></div>
                </div>
              ))}
            </dl>
            <p className={styles.note}>
              Remove Sodium, Iris, Distant Horizons, Voxy and C2ME from your profile before launching.
              Check <a href={releases}>Modrinth</a> for a build that matches your Minecraft version.
            </p>
          </section>

          <section id="install" className={styles.install} aria-labelledby="install-title">
            <div>
              <h2 id="install-title">Install MetalRender</h2>
              <p>Set up a Fabric profile in Minecraft Java Edition.</p>
            </div>
            <ol>
              <li>Install <a href="https://fabricmc.net/use/installer/">Fabric Loader</a> for your Minecraft version.</li>
              <li>Put <a href="https://modrinth.com/mod/fabric-api">Fabric API</a> and <a href={releases}>MetalRender</a> in your <code>mods</code> folder.</li>
              <li>Launch Minecraft using your Fabric profile.</li>
            </ol>
          </section>
        </div>
      </main>

      <footer className={styles.footer}>
        <span>MetalRender</span>
        <div>
          <a href={modrinth}>Modrinth</a>
          <a href={`${github}/issues`}>Report an issue <IconArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}
