import styles from "./page.module.css";

const screens = [
  { name: "Owner setup", detail: "Batch recipes, nutrition per gram, tool assignment" },
  { name: "Serving line", detail: "Scoop with live grams and a portion guide" },
  { name: "Live macro screen", detail: "The bowl's macros building as it's made" },
  { name: "Receipt + customer view", detail: "QR receipt and the customer's meal log" },
  { name: "Owner report", detail: "Portion accuracy and food cost" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.brand}>Scuvo</p>
        <h1 className={styles.title}>Every scoop, measured.</h1>
        <p className={styles.lead}>
          Demo in progress. Screens below are built one issue at a time.
        </p>
        <ol className={styles.screens}>
          {screens.map((s) => (
            <li key={s.name}>
              <span className={styles.screenName}>{s.name}</span>
              <span className={styles.screenDetail}>{s.detail}</span>
              <span className={styles.badge}>Coming soon</span>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
