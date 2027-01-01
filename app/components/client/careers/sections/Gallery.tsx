import Image from "next/image";
import styles from "./Gallery.module.css";

const photos = [
  { file: "g1.jpg", alt: "Construction workers in yellow hard hats" },
  { file: "g2.jpg", alt: "Three colleagues reviewing site plans" },
  { file: "g3.jpg", alt: "A smiling team member in a white hard hat and safety vest" },
  { file: "g4.jpg", alt: "A construction crew gathered on site" },
  { file: "g5.jpg", alt: "Workers raising their arms beneath tower cranes" },
];

export default function Gallery() {
  return (
    <section aria-label="Life at PMK" className="overflow-hidden">
      <ul className={styles.gallery}>
        {photos.map(({ file, alt }, index) => (
          <li key={file} style={{ animationDelay: `${(index - 4) * 4 - 0.6}s` }}>
            <Image
              src={`/assets/images/careers/gallery/${file}`}
              alt={alt}
              fill
              sizes="(max-width: 1200px) 333px, 28vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
      <div className="container pt-120">
        <hr className="border-border-color" />
      </div>
    </section>
  );
}
