import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Columns,
  FileText,
  Lightbulb,
  PenTool,
  Rows,
  Sparkles,
  Table2
} from 'lucide-react';
import { CURRICULUM_TOPICS, TableData } from '../data/curriculum';

interface Props {
  onReward: (xp: number, reason: string, badgeId?: string) => void;
  onOpenTopic: (topicId: string) => void;
}

type AnatomyPart = 'titel' | 'kopfzeile' | 'vorspalte' | 'einheiten' | 'vergleich';

const ANATOMY_ITEMS: { id: AnatomyPart; label: string; title: string; meaning: string; tip: string }[] = [
  {
    id: 'titel',
    label: '1. Titel & Thema',
    title: 'Tabellentitel (Überschrift)',
    meaning: 'Sagt dir sofort, WAS verglichen wird und aus welchem Thema die Daten stammen.',
    tip: 'Beginne jede schriftliche Auswertung im Gymnasium mit dem Titel: „Die Tabelle ‚…‘ zeigt …“!'
  },
  {
    id: 'kopfzeile',
    label: '2. Kopfzeile (Spalten)',
    title: 'Kopfzeile = Vergleichskriterien (senkrecht lesen!)',
    meaning: 'Die oberste Zeile nennt die Merkmale (z. B. Höhe, Temperatur, Nutzung). Liest du eine Spalte von oben nach unten, vergleichst du alle Objekte direkt miteinander!',
    tip: 'Ideal für Extremwerte (Was ist am höchsten / größten / wärmsten?)!'
  },
  {
    id: 'vorspalte',
    label: '3. Vorspalte (Zeilen)',
    title: 'Vorspalte = Objekte / Regionen (waagerecht lesen!)',
    meaning: 'Die linke Spalte nennt die Länder, Klimazonen oder Vulkantypen. Liest du eine Zeile von links nach rechts, bekommst du ein vollständiges Steckbrief-Profil!',
    tip: 'Nutze die Zeilen, um ein einzelnes Objekt genau zu beschreiben.'
  },
  {
    id: 'einheiten',
    label: '4. Maßeinheiten',
    title: 'Maßeinheiten (m ü. NN, °C, mm, km²)',
    meaning: 'Zahlen ohne Einheit sind in Geographie nutzlos! Steht in der Kopfzeile „Höhe (m)“ oder „Niederschlag (mm)“, gilt diese Einheit für alle Zahlen darunter.',
    tip: 'In Klassenarbeiten gibt es Punktabzug, wenn du „2.962“ statt „2.962 m“ schreibst!'
  },
  {
    id: 'vergleich',
    label: '5. Vergleichs-Blick',
    title: 'Wie man zwei Zeilen geschickt vergleicht',
    meaning: 'Im Gymnasium reicht es nicht, nur Zahlen abzuschreiben: Du verbindest zwei Zeilen mit Vergleichswörtern wie „während“, „im Gegensatz zu“ oder „doppelt so hoch“.',
    tip: 'Beispiel: „Während Tiefländer unter 200 m bleiben, ragen Hochgebirge über 1.500 m hinaus.“'
  }
];

interface EnrichedTable extends TableData {
  id: string;
  topicId: string;
  topicTitle: string;
  grade: string;
  whyLearned: string;
  examQuestion: string;
}

const TABLE_PURPOSES: Record<string, { why: string; exam: string }> = {
  'Großlandschaften Europas im Vergleich': {
    why: 'Mit dieser Tabelle lernst du in Klasse 6, wie man Europas Landschaften nach Höhe, Aussehen und menschlicher Nutzung sauber ordnet.',
    exam: '„Vergleiche Mittelgebirge und Hochgebirge anhand der Tabelle nach Höhe, Merkmalen und Nutzung.“'
  },
  'Bedeutende Flüsse Europas': {
    why: 'Du lernst Zahlen (Längen in km) zu ordnen und zu erkennen, welche Flüsse Grenzen überqueren und wichtige Handelswege sind.',
    exam: '„Nenne den längsten Fluss Europas und erkläre, warum der Rhein wirtschaftlich so bedeutend ist.“'
  },
  'Die vier großen Klimazonen der Erde': {
    why: 'Das ist DIE wichtigste Überblickstabelle für Klasse 6 & 7: Sie verbindet Temperatur, Niederschlag und Vegetation auf der ganzen Erde.',
    exam: '„Beschreibe die Unterschiede zwischen der gemäßigten und der tropischen Klimazone.“'
  },
  'Seeklima vs. Landklima in Europa': {
    why: 'Hier verstehst du, warum Städte auf demselben Breitengrad (z. B. Hamburg und Moskau) völlig unterschiedliche Winter haben.',
    exam: '„Erkläre mithilfe der Tabelle den Unterschied bei der Jahresamplitude zwischen Seeklima und Landklima.“'
  },
  'Großer Maßstab vs. Kleiner Maßstab': {
    why: 'Hilft dir, die häufigste Klassenarbeits-Falle in Klasse 6 zu vermeiden: Große Zahl hinter dem Doppelpunkt = kleiner Maßstab!',
    exam: '„Entscheide, welchen Maßstab du für eine Klassenwanderung wählst, und begründe anhand der Tabelle.“'
  },
  'Wichtige Kartenarten im Schulatlas': {
    why: 'Zeigt dir, welche Atlas-Karte du bei welcher Frage aufschlagen musst (physisch, politisch oder thematisch).',
    exam: '„Ordne drei geographische Fragen jeweils der passenden Kartenart zu.“'
  },
  'Schildvulkan vs. Schichtvulkan im Vergleich': {
    why: 'Zentrale Vergleichstabelle der 7. Klasse: Du erkennst, wie die Zähflüssigkeit der Lava direkt die Form und Gefahr eines Vulkans bestimmt!',
    exam: '„Vergleiche Schildvulkan und Schichtvulkan hinsichtlich Form, Lava und Ausbruchsart.“'
  },
  'Der Schalenbau der Erde': {
    why: 'Macht unvorstellbare Tiefen (bis 6.371 km) und Temperaturen (5.500 °C) systematisch ablesbar und vergleichbar.',
    exam: '„Beschreibe, wie sich Temperatur und Zustand vom Erdmantel bis zum inneren Erdkern verändern.“'
  },
  'Konventionelle vs. Ökologische Landwirtschaft': {
    why: 'Eine klassische Pro-und-Contra-Tabelle für Urteilsaufgaben („Beurteile!“) im Gymnasium.',
    exam: '„Vergleiche beide Wirtschaftsformen hinsichtlich Pflanzenschutz und Umweltwirkung.“'
  },
  'Massentourismus vs. Sanfter Tourismus': {
    why: 'Zeigt übersichtlich Chancen und Risiken des Reisens – perfekt, um eine begründete eigene Meinung zu schreiben!',
    exam: '„Nenne anhand der Tabelle drei Unterschiede zwischen Massentourismus und Sanftem Tourismus.“'
  }
};

const WRITE_CHECK_QUESTIONS = [
  {
    id: 'wc1',
    prompt: 'Welche Einleitung ist für eine Tabellen-Auswertung im Gymnasium am besten geschrieben?',
    options: [
      '„In der Tabelle stehen halt viele Zahlen über Berge.“',
      '„Die Tabelle ‚Großlandschaften Europas im Vergleich‘ stellt Tiefland, Mittelgebirge und Hochgebirge nach Höhe (in m ü. NN), Merkmalen und Nutzung gegenüber.“',
      '„Hochgebirge sind 1.500.“',
      '„Ich finde die Alpen schön.“'
    ],
    correct: 1,
    explanation: 'Eine starke Gymnasium-Einleitung nennt immer den genauen Tabellentitel, die verglichenen Objekte, die Kriterien und die Maßeinheit!'
  },
  {
    id: 'wc2',
    prompt: 'Du sollst Schildvulkan und Schichtvulkan anhand einer Tabelle VERGLEICHEN. Welcher Satz nutzt die beste Vergleichs-Sprache?',
    options: [
      '„Schildvulkan: flach. Schichtvulkan: steil.“',
      '„Beide Vulkantypen entstehen durch aufsteigendes Magma; während der Schildvulkan jedoch dünnflüssige Lava und flache Hänge besitzt, bildet der Schichtvulkan durch zähflüssige Lava einen steilen Kegel.“',
      '„Der Vesuv ist in Italien und sehr bekannt.“',
      '„Vulkane sind heiß.“'
    ],
    correct: 1,
    explanation: 'Super! Ein guter Vergleich nennt Gemeinsamkeiten („Beide…“) UND Unterschiede mit Signalwörtern („während … jedoch …“).'
  },
  {
    id: 'wc3',
    prompt: 'In welcher Richtung liest du eine Tabelle, wenn du alle Klimazonen nur nach dem Kriterium „Niederschlag“ vergleichen willst?',
    options: [
      'Waagerecht (in einer Zeile von links nach rechts)',
      'Senkrecht (in der Spalte „Niederschlag“ von oben nach unten)',
      'Diagonal von links oben nach rechts unten',
      'Nur die letzte Zeile'
    ],
    correct: 1,
    explanation: 'Genau! Senkrecht (Spalte) = mehrere Objekte nach demselben Merkmal vergleichen; waagerecht (Zeile) = ein Objekt im Detail beschreiben.'
  }
];

export const TabellenLab: React.FC<Props> = ({ onReward, onOpenTopic }) => {
  const allTables: EnrichedTable[] = useMemo(() => {
    const list: EnrichedTable[] = [];
    CURRICULUM_TOPICS.forEach((topic) => {
      topic.tables.forEach((tbl, idx) => {
        const meta = TABLE_PURPOSES[tbl.title] ?? {
          why: 'Hilft dir, komplexe geographische Informationen übersichtlich zu ordnen und zu vergleichen.',
          exam: '„Vergleiche zwei Zeilen der Tabelle anhand von mindestens zwei Kriterien.“'
        };
        list.push({
          ...tbl,
          id: `${topic.id}-${idx}`,
          topicId: topic.id,
          topicTitle: topic.title,
          grade: topic.grade,
          whyLearned: meta.why,
          examQuestion: meta.exam
        });
      });
    });
    return list;
  }, []);

  const [anatomyPart, setAnatomyPart] = useState<AnatomyPart>('kopfzeile');
  const [selectedTableId, setSelectedTableId] = useState<string>(allTables[0].id);
  const [selectedCol, setSelectedCol] = useState<number | null>(1);
  const [selectedRow, setSelectedRow] = useState<number | null>(0);
  const [writeAnswers, setWriteAnswers] = useState<Record<string, number>>({});

  const activeTable = allTables.find((t) => t.id === selectedTableId) ?? allTables[0];
  const anatomyInfo = ANATOMY_ITEMS.find((a) => a.id === anatomyPart)!;

  // Dynamic Gymnasium sentence generator based on clicked row or column!
  const generatedSentence = useMemo(() => {
    if (selectedRow !== null && activeTable.rows[selectedRow]) {
      const row = activeTable.rows[selectedRow];
      const h1 = activeTable.headers[1] ?? 'Merkmal';
      const h2 = activeTable.headers[2];
      const obj = row[0];
      if (h2 && row[2]) {
        return `Zeilen-Beschreibung (${obj}): „Betrachtet man „${obj}“, so zeigt die Spalte „${h1}“ den Wert „${row[1]}“, während unter „${h2}“ das Merkmal „${row[2]}“ typisch ist.“`;
      }
      return `Zeilen-Beschreibung (${obj}): „Für „${obj}“ gibt die Tabelle unter „${h1}“ Folgendes an: ${row[1]}.“`;
    }
    if (selectedCol !== null && selectedCol > 0 && activeTable.rows.length >= 2) {
      const colName = activeTable.headers[selectedCol];
      const rA = activeTable.rows[0];
      const rB = activeTable.rows[activeTable.rows.length - 1];
      return `Spalten-Vergleich (${colName}): „Vergleicht man das Kriterium „${colName}“, so gilt für „${rA[0]}“: ${rA[selectedCol]} – im Gegensatz dazu zeigt „${rB[0]}“: ${rB[selectedCol]}.“`;
    }
    return 'Klicke auf eine Spalten-Überschrift (senkrechter Vergleich) oder auf eine Zeile (waagerechter Steckbrief), um einen fertigen Gymnasium-Mustersatz zu sehen!';
  }, [activeTable, selectedCol, selectedRow]);

  const handleWriteAnswer = (qId: string, idx: number, correctIdx: number) => {
    if (writeAnswers[qId] !== undefined) return;
    const next = { ...writeAnswers, [qId]: idx };
    setWriteAnswers(next);
    if (idx === correctIdx) {
      onReward(20, 'Tabellen-Schreib-Check richtig gelöst!');
    }
    const allDone = WRITE_CHECK_QUESTIONS.every((q) => next[q.id] !== undefined);
    const totalOk = WRITE_CHECK_QUESTIONS.filter((q) => next[q.id] === q.correct).length;
    if (allDone && totalOk >= 2) {
      onReward(30, 'Tabellen-Werkstatt erfolgreich gemeistert!', 'table-profi');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {/* Intro Header */}
      <div className="section-head" style={{ marginBottom: 0 }}>
        <div>
          <h2>Tabellen-Werkstatt: Verstehen, Lesen &amp; Schreiben (6./7. Klasse)</h2>
          <p>
            Im deutschen Gymnasium sind Tabellen überall – im Schulbuch, im Atlas und in fast jeder Klassenarbeit!
            Hier lernst du, <strong>wie Tabellen aufgebaut sind</strong>, <strong>was alle 10 wichtigen Lehrplan-Tabellen bedeuten</strong> und <strong>wie man starke Sätze daraus schreibt</strong>.
          </p>
        </div>
      </div>

      {/* PART 1: Interactive Anatomy of a Table */}
      <section className="atlas-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.85rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Table2 size={20} color="var(--ocean)" />
            1. Wie ist eine Geographie-Tabelle aufgebaut? (Klicke die 5 Teile an!)
          </h3>
          <span className="grade-pill">Grundlagen-Training</span>
        </div>

        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          {ANATOMY_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`city-chip ${anatomyPart === item.id ? 'active' : ''}`}
              onClick={() => setAnatomyPart(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          {/* Annotated Live Mini-Table */}
          <div style={{ background: '#fff', border: '2px solid var(--parchment-border)', borderRadius: '14px', padding: '0.9rem' }}>
            <div
              style={{
                padding: '0.45rem 0.65rem',
                borderRadius: '8px',
                marginBottom: '0.55rem',
                fontWeight: 800,
                background: anatomyPart === 'titel' ? '#fef08a' : '#f8f3e6',
                border: anatomyPart === 'titel' ? '2px solid #ca8a04' : '1px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              📊 Großlandschaften Europas im Vergleich
            </div>

            <div className="table-wrap" style={{ margin: 0 }}>
              <table className="geo-table" style={{ fontSize: '0.83rem' }}>
                <thead>
                  <tr>
                    <th
                      style={{
                        background: anatomyPart === 'kopfzeile' || anatomyPart === 'vorspalte' ? '#bae6fd' : undefined,
                        outline: anatomyPart === 'kopfzeile' ? '2px solid #0284c7' : undefined
                      }}
                    >
                      Landschaft
                    </th>
                    <th
                      style={{
                        background:
                          anatomyPart === 'kopfzeile'
                            ? '#bae6fd'
                            : anatomyPart === 'einheiten'
                            ? '#fef08a'
                            : undefined,
                        outline: anatomyPart === 'einheiten' ? '2px solid #ca8a04' : undefined
                      }}
                    >
                      Höhe (m ü. NN)
                    </th>
                    <th
                      style={{
                        background: anatomyPart === 'kopfzeile' ? '#bae6fd' : undefined
                      }}
                    >
                      Typische Nutzung
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Tiefland', '0 – 200 m', 'Ackerbau, Häfen'],
                    ['Mittelgebirge', '200 – 1.500 m', 'Wald, Wandern'],
                    ['Hochgebirge', 'über 1.500 m', 'Tourismus, Almen']
                  ].map((r, rIdx) => (
                    <tr
                      key={r[0]}
                      style={{
                        background:
                          anatomyPart === 'vergleich' && (rIdx === 0 || rIdx === 2)
                            ? '#dcfce7'
                            : undefined
                      }}
                    >
                      <td
                        style={{
                          background: anatomyPart === 'vorspalte' ? '#fed7aa' : undefined,
                          outline: anatomyPart === 'vorspalte' ? '2px solid #ea580c' : undefined
                        }}
                      >
                        {r[0]}
                      </td>
                      <td
                        style={{
                          background: anatomyPart === 'einheiten' ? '#fef9c3' : undefined,
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700
                        }}
                      >
                        {r[1]}
                      </td>
                      <td>{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: '0.45rem', textAlign: 'right' }}>
              Quelle: GeoAtlas 6/7 Schulbuch-Übersicht
            </div>
          </div>

          {/* Explanation Box for clicked part */}
          <div className="operator-box" style={{ margin: 0 }}>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--ocean-dark)', marginBottom: '0.4rem' }}>
              {anatomyInfo.title}
            </div>
            <p style={{ margin: '0 0 0.7rem', fontSize: '0.94rem' }}>{anatomyInfo.meaning}</p>
            <div style={{ background: '#fff', border: '1px solid #9bd1d6', borderRadius: '10px', padding: '0.7rem 0.85rem', fontSize: '0.88rem' }}>
              <strong style={{ color: 'var(--terracotta)' }}>Gymnasium-Tipp: </strong>
              {anatomyInfo.tip}
            </div>
          </div>
        </div>
      </section>

      {/* PART 2: All 10 Gymnasium Tables Interactive Explorer */}
      <section className="atlas-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.9rem' }}>
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <BookOpen size={20} color="var(--terracotta)" />
              2. Alle 10 wichtigen Lehrplan-Tabellen (Klasse 6 &amp; 7)
            </h3>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
              Wähle eine Tabelle aus und klicke auf eine <strong>Spalte</strong> (senkrecht vergleichen) oder eine <strong>Zeile</strong> (waagerecht beschreiben) – der Satz-Assistent zeigt dir sofort, wie man darüber schreibt!
            </p>
          </div>
          <button className="btn-outline" onClick={() => onOpenTopic(activeTable.topicId)} style={{ fontSize: '0.82rem' }}>
            Zum Kapitel „{activeTable.topicTitle}“ →
          </button>
        </div>

        {/* Selector for all 10 tables */}
        <div className="chip-row" style={{ marginBottom: '1rem' }}>
          {allTables.map((tbl, idx) => (
            <button
              key={tbl.id}
              className={`city-chip ${tbl.id === activeTable.id ? 'active' : ''}`}
              style={{ fontSize: '0.8rem', padding: '0.38rem 0.75rem' }}
              onClick={() => {
                setSelectedTableId(tbl.id);
                setSelectedRow(0);
                setSelectedCol(null);
              }}
            >
              {idx + 1}. {tbl.title}
            </button>
          ))}
        </div>

        {/* Table meta bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '0.5rem'
          }}
        >
          <div>
            <strong style={{ fontSize: '1.12rem' }}>📊 {activeTable.title}</strong>
            <span className="grade-pill" style={{ marginLeft: '0.55rem' }}>{activeTable.grade}</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', display: 'flex', gap: '0.75rem' }}>
            <span><Columns size={13} style={{ verticalAlign: 'middle' }} /> Spalte klicken = vergleichen</span>
            <span><Rows size={13} style={{ verticalAlign: 'middle' }} /> Zeile klicken = beschreiben</span>
          </div>
        </div>

        {/* Interactive Highlightable Table */}
        <div className="table-wrap" style={{ marginTop: '0.4rem' }}>
          <table className="geo-table">
            <thead>
              <tr>
                {activeTable.headers.map((h, cIdx) => {
                  const isSelCol = selectedCol === cIdx;
                  return (
                    <th
                      key={h}
                      onClick={() => {
                        if (cIdx === 0) return;
                        setSelectedCol(cIdx);
                        setSelectedRow(null);
                      }}
                      style={{
                        cursor: cIdx > 0 ? 'pointer' : 'default',
                        background: isSelCol ? '#0f6b74' : undefined,
                        color: isSelCol ? '#fff' : undefined,
                        transition: 'background 0.15s'
                      }}
                      title={cIdx > 0 ? 'Klicken zum Vergleichen dieser Spalte' : undefined}
                    >
                      {h} {cIdx > 0 && <span style={{ opacity: 0.7, fontSize: '0.72rem' }}>▼</span>}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {activeTable.rows.map((row, rIdx) => {
                const isSelRow = selectedRow === rIdx;
                return (
                  <tr
                    key={rIdx}
                    onClick={() => {
                      setSelectedRow(rIdx);
                      setSelectedCol(null);
                    }}
                    style={{
                      cursor: 'pointer',
                      background: isSelRow ? '#fef3c7' : undefined
                    }}
                    title="Klicken zum Beschreiben dieser Zeile"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        style={{
                          background: selectedCol === cIdx ? '#e0f2fe' : undefined,
                          fontWeight: selectedCol === cIdx || isSelRow ? 700 : undefined
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Auto-Generated Gymnasium Sentence + Why we learn this table */}
        <div className="grid-2" style={{ marginTop: '0.9rem' }}>
          <div className="operator-box" style={{ margin: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, color: 'var(--ocean-dark)', marginBottom: '0.35rem' }}>
              <PenTool size={16} />
              So schreibst du einen starken Satz aus dieser Tabelle:
            </div>
            <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600 }}>{generatedSentence}</p>
          </div>

          <div className="merke-box" style={{ margin: 0 }}>
            <div className="merke-title" style={{ fontSize: '0.96rem' }}>
              <Lightbulb size={17} />
              Wozu lernt man diese Tabelle im Gymnasium?
            </div>
            <p style={{ margin: '0 0 0.45rem', fontSize: '0.88rem', color: '#422006' }}>{activeTable.whyLearned}</p>
            <div style={{ fontSize: '0.84rem', color: '#78350f' }}>
              <strong>Typische Klassenarbeits-Aufgabe:</strong> {activeTable.examQuestion}
            </div>
          </div>
        </div>
      </section>

      {/* PART 3: 4-Step Writing Formula + Satzbausteine + Interactive Schreib-Check */}
      <div className="grid-2">
        <section className="atlas-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
            <FileText size={20} color="var(--forest)" />
            3. Das 4-Schritte-Rezept zum Schreiben
          </h3>
          <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.65rem', fontSize: '0.91rem' }}>
            <li>
              <strong>Einleitung (Titel + Thema):</strong>
              <br />
              <span style={{ color: 'var(--ink-soft)' }}>„Die Tabelle ‚…‘ zeigt/vergleicht … (Angaben in km / °C / %).“</span>
            </li>
            <li>
              <strong>Extremwerte ablesen (Max &amp; Min):</strong>
              <br />
              <span style={{ color: 'var(--ink-soft)' }}>„Den höchsten Wert erreicht … mit …, am niedrigsten liegt … mit … .“</span>
            </li>
            <li>
              <strong>Vergleichen mit Signalwörtern:</strong>
              <br />
              <span style={{ color: 'var(--ink-soft)' }}>Nutze: <strong>während</strong>, <strong>im Gegensatz zu</strong>, <strong>dagegen</strong>, <strong>sowohl … als auch</strong>, <strong>mehr als doppelt so hoch wie</strong>.</span>
            </li>
            <li>
              <strong>Geographisch erklären (Warum?):</strong>
              <br />
              <span style={{ color: 'var(--ink-soft)' }}>„Ein Grund dafür ist, dass …“ / „Dies liegt an … (Klima, Relief, Lage am Meer).“</span>
            </li>
          </ol>
        </section>

        <section className="atlas-card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--terracotta)', marginBottom: '0.75rem' }}>
            <Sparkles size={20} />
            4. Schreib-Check: Welcher Satz bekommt volle Punkte?
          </h3>
          <div style={{ display: 'grid', gap: '0.95rem' }}>
            {WRITE_CHECK_QUESTIONS.map((q, idx) => {
              const chosen = writeAnswers[q.id];
              const answered = chosen !== undefined;
              const isOk = chosen === q.correct;
              return (
                <div key={q.id} style={{ background: 'var(--parchment-bg)', padding: '0.85rem', borderRadius: '12px', border: '1px solid var(--parchment-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.45rem' }}>
                    {idx + 1}. {q.prompt}
                  </div>
                  <div className="option-list" style={{ margin: 0, gap: '0.4rem' }}>
                    {q.options.map((opt, optIdx) => {
                      const showRight = answered && optIdx === q.correct;
                      const showWrong = answered && chosen === optIdx && !isOk;
                      return (
                        <button
                          key={optIdx}
                          disabled={answered}
                          onClick={() => handleWriteAnswer(q.id, optIdx, q.correct)}
                          className={`option-btn ${showRight ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                          style={{ padding: '0.55rem 0.78rem', fontSize: '0.84rem' }}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 size={16} color="#15803d" />}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className={`feedback-banner ${isOk ? 'ok' : 'err'}`} style={{ fontSize: '0.83rem', padding: '0.6rem 0.75rem' }}>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
