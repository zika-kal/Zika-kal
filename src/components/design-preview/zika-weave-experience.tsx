"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import styles from "./zika-weave-experience.module.css";

const modules = [
  { en: "Marketplace", am: "ገበያ", color: "#FE5101", copyEn: "Discover products and services from ambitious makers.", copyAm: "ከፈጣሪዎች ምርቶችንና አገልግሎቶችን ያግኙ።" },
  { en: "Digital products", am: "ዲጂታል ምርቶች", color: "#FF9A62", copyEn: "Build once. Share knowledge and digital value worldwide.", copyAm: "እውቀትዎንና ዲጂታል ምርቶችዎን ለዓለም ያቅርቡ።" },
  { en: "Creative services", am: "የፈጠራ አገልግሎቶች", color: "#F5F5F5", copyEn: "Turn creative skills into meaningful client work.", copyAm: "የፈጠራ ችሎታዎን ወደ ትርጉም ያለው ሥራ ይቀይሩ።" },
  { en: "Learning", am: "ትምህርት", color: "#B9BEC8", copyEn: "Learn practical skills and keep moving forward.", copyAm: "ተግባራዊ ክህሎቶችን ይማሩና ወደፊት ይሂዱ።" },
  { en: "AI tools", am: "AI መሣሪያዎች", color: "#FF7040", copyEn: "Move from first idea to finished outcome faster.", copyAm: "ሀሳብዎን በፍጥነት ወደ ውጤት ይቀይሩ።" },
  { en: "Affiliate", am: "አፊሊየት", color: "#E5D4C8", copyEn: "Grow through trusted recommendations and partnerships.", copyAm: "በታማኝ ምክረ-ሀሳቦችና ትብብሮች ያድጉ።" },
  { en: "Business directory", am: "የቢዝነስ ማውጫ", color: "#FE5101", copyEn: "Find businesses, expertise and new connections.", copyAm: "ቢዝነሶችን፣ ባለሙያዎችንና አዳዲስ ግንኙነቶችን ያግኙ።" },
] as const;

type StrandProps = {
  index: number;
  vertical: boolean;
  color: string;
  progress: number;
  selected: number;
  reducedMotion: boolean;
};

function seeded(seed: number) {
  const n = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
}

function makeGeometry(index: number, vertical: boolean, scattered: boolean) {
  const points: THREE.Vector3[] = [];
  const lane = (index - 3) * 0.48;

  for (let step = 0; step <= 56; step += 1) {
    const t = (step / 56) * 2 - 1;
    const x = vertical ? lane : t * 4.9;
    const y = vertical ? t * 3.45 : lane;
    const spreadX = scattered ? seeded(index * 1000 + step * 3 + (vertical ? 71 : 0)) * 1.7 : 0;
    const spreadY = scattered ? seeded(index * 1200 + step * 5 + (vertical ? 19 : 0)) * 1.4 : 0;
    const z = scattered
      ? seeded(index * 1500 + step * 7 + (vertical ? 31 : 0)) * 2.4
      : Math.sin(t * 9 + index * Math.PI) * 0.15;

    points.push(new THREE.Vector3(x + spreadX, y + spreadY, z));
  }

  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points),
    56,
    0.022,
    5,
    false
  );
}

function Strand({
  index,
  vertical,
  color,
  progress,
  selected,
  reducedMotion,
}: StrandProps) {
  const geometry = useMemo(() => {
    const loose = makeGeometry(index, vertical, true);
    const woven = makeGeometry(index, vertical, false);
    const animated = loose.clone();

    const loosePositions = Float32Array.from(loose.attributes.position.array);
    const wovenPositions = Float32Array.from(woven.attributes.position.array);

    loose.dispose();
    woven.dispose();

    return { animated, loosePositions, wovenPositions };
  }, [index, vertical]);

  useEffect(() => () => geometry.animated.dispose(), [geometry]);

  useFrame(({ clock }, delta) => {
    const position = geometry.animated.attributes.position as THREE.BufferAttribute;
    const eased = progress * progress * (3 - 2 * progress);
    const waveStrength = reducedMotion ? 0 : 0.16 * (1 - eased) + 0.035;
    const time = clock.elapsedTime;

    for (let i = 0; i < position.count; i += 1) {
      const offset = i * 3;
      const x = THREE.MathUtils.lerp(
        geometry.loosePositions[offset],
        geometry.wovenPositions[offset],
        eased
      );
      const y = THREE.MathUtils.lerp(
        geometry.loosePositions[offset + 1],
        geometry.wovenPositions[offset + 1],
        eased
      );
      const z = THREE.MathUtils.lerp(
        geometry.loosePositions[offset + 2],
        geometry.wovenPositions[offset + 2],
        eased
      );
      position.setXYZ(
        i,
        x,
        y,
        z + Math.sin(time * 1.25 + i * 0.13 + index) * waveStrength
      );
    }

    position.needsUpdate = true;
    geometry.animated.computeVertexNormals();

    const material = (geometry.animated as THREE.BufferGeometry).userData.material as THREE.MeshStandardMaterial | undefined;
    if (material) {
      const target = selected < 0 || selected === index ? 0.9 : 0.1;
      material.opacity = THREE.MathUtils.damp(material.opacity, target, 5, delta);
    }
  });

  return (
    <mesh geometry={geometry.animated}>
      <meshStandardMaterial
        color={color}
        roughness={0.38}
        metalness={0.18}
        emissive={color}
        emissiveIntensity={0.12}
        transparent
        opacity={0.9}
        onUpdate={(material) => {
          geometry.animated.userData.material = material;
        }}
      />
    </mesh>
  );
}

function WeaveScene({
  progress,
  selected,
  reducedMotion,
}: {
  progress: number;
  selected: number;
  reducedMotion: boolean;
}) {
  const strands = modules.map((module, index) => (
    <Strand
      key={`h-${index}`}
      index={index}
      vertical={false}
      color={module.color}
      progress={progress}
      selected={selected}
      reducedMotion={reducedMotion}
    />
  ));

  return (
    <group rotation={[-0.12, 0, 0]}>
      {strands}
      {modules.map((module, index) => (
        <Strand
          key={`v-${index}`}
          index={index}
          vertical
          color={module.color}
          progress={progress}
          selected={selected}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

export function ZikaWeaveExperience({ lang }: { lang: "am" | "en" }) {
  const isAm = lang === "am";
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState(-1);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        maxScroll > 0
          ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
          : 0
      );
    };

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);

    updateScroll();
    updateMotion();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    media.addEventListener("change", updateMotion);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  const active = selected >= 0 ? modules[selected] : null;

  return (
    <main className={styles.experience} lang={lang}>
      <div className={styles.canvas} aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 12], fov: 43 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          fallback={<div className={styles.canvasFallback} />}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 7]} intensity={1.25} />
          <pointLight position={[-4, -2, 4]} color="#FE5101" intensity={1.5} />
          <WeaveScene
            progress={progress}
            selected={selected}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>

      <header className={styles.header}>
        <a href={`/${lang}`} className={styles.logo} aria-label="ZIKA home">
          ZIKA<span>.</span>
        </a>
        <span className={styles.tagline}>DREAM · TRADE · GROW</span>
        <a className={styles.language} href={isAm ? "/en/design-preview" : "/am/design-preview"}>
          {isAm ? "EN" : "አማ"}
        </a>
      </header>

      <section className={`${styles.section} ${styles.hero}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>ONE ECOSYSTEM. INFINITE POSSIBILITIES.</span>
          <h1>
            {isAm ? <>ሕልምዎን<br /><span>ወደ እውነት</span><br />ይቀይሩ።</> : <>Turn your<br /><span>ambition</span><br />into momentum.</>}
          </h1>
          <p>
            {isAm
              ? "ይፍጠሩ። ይገበያዩ። ይማሩ። ያድጉ። ሁሉም በአንድ የተገናኘ የዲጂታል ቢዝነስ መድረክ።"
              : "Create, trade, learn and grow in one connected digital business ecosystem."}
          </p>
          <a href="#ecosystem" className={styles.cta}>
            {isAm ? "የZIKA ዓለምን ይመልከቱ" : "Explore the ecosystem"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className={styles.scrollHint}>
          {isAm ? "ወደ ታች ያሸብልሉ" : "SCROLL TO WEAVE"} <span aria-hidden="true">↓</span>
        </span>
      </section>

      <section className={`${styles.section} ${styles.story}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>CONNECTED BY OPPORTUNITY</span>
          <h2>
            {isAm ? <>እያንዳንዱ ክር<br /><span>አንድ ዕድል ነው።</span></> : <>Every thread<br /><span>creates opportunity.</span></>}
          </h2>
          <p>
            {isAm
              ? "ገዢዎች፣ ሻጮች፣ ፈጣሪዎች፣ ፍሪላንሰሮችና አስተማሪዎች በአንድ ሥነ-ምህዳር ውስጥ ይገናኛሉ።"
              : "Customers, vendors, creators, freelancers and instructors connect in one shared ecosystem."}
          </p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.ecosystem}`} id="ecosystem">
        <div className={styles.content}>
          <span className={styles.eyebrow}>THE ZIKA ECOSYSTEM</span>
          <h2>
            {isAm ? <>አንድ መድረክ።<br /><span>ብዙ ዕድሎች።</span></> : <>One platform.<br /><span>Many possibilities.</span></>}
          </h2>

          <div className={styles.moduleGrid}>
            {modules.map((module, index) => (
              <button
                className={styles.module}
                type="button"
                key={module.en}
                aria-pressed={selected === index}
                onClick={() => setSelected(selected === index ? -1 : index)}
                style={{ "--module-color": module.color } as React.CSSProperties}
              >
                <span className={styles.moduleDot} />
                <span>{isAm ? module.am : module.en}</span>
                <span className={styles.moduleArrow} aria-hidden="true">↗</span>
              </button>
            ))}
          </div>

          <div className={styles.infoPanel} aria-live="polite">
            {active ? (
              <>
                <strong>{isAm ? active.am : active.en}</strong>
                <p>{isAm ? active.copyAm : active.copyEn}</p>
              </>
            ) : (
              <p>{isAm ? "ሞጁሉን ይምረጡ፤ ተዛማጅ የ3D ክር ይበራል።" : "Select a module to highlight its thread in the 3D weave."}</p>
            )}
          </div>
          <p className={styles.previewNote}>
            {isAm ? "ይህ የዲዛይን ቅድመ-እይታ ነው፤ የቀጥታ ግብይት ወይም የክፍያ ተግባር የለውም።" : "Design preview only. No live commerce, account or payment actions."}
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <a href={`/${lang}`} className={styles.logo}>ZIKA<span>.</span></a>
        <span>DREAM · TRADE · GROW</span>
      </footer>
    </main>
  );
}
