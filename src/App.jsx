import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, Clock3, Crown, HelpCircle, Lightbulb, Pause, Play,
  Plus, RotateCcw, Sparkles, Volume2, VolumeX, X
} from "lucide-react";
import { useRef } from "react";
import ComputerCrew from "./ComputerCrew";
import "./App.css";

const CATALOG = {
  "พื้นฐานคอมพิวเตอร์": [
    ["COMPUTER", "คอมพิวเตอร์", "เครื่องอิเล็กทรอนิกส์ที่รับข้อมูล ประมวลผล และแสดงผล"],
    ["ELECTRONIC", "อิเล็กทรอนิกส์", "อุปกรณ์หรือระบบที่ทำงานด้วยวงจรไฟฟ้า"],
    ["PROCESS", "ประมวลผล", "การทำงานกับข้อมูลตามขั้นตอน"],
    ["INPUT", "ข้อมูลนำเข้า", "ข้อมูลที่ส่งเข้าสู่ระบบคอมพิวเตอร์"],
    ["OUTPUT", "ผลลัพธ์", "ข้อมูลที่ได้จากการประมวลผล"],
    ["STORAGE", "หน่วยเก็บข้อมูล", "พื้นที่สำหรับบันทึกข้อมูล"],
    ["INFORMATION", "สารสนเทศ", "ข้อมูลที่ผ่านการประมวลผลและนำไปใช้ได้"],
    ["AUTOMATIC", "อัตโนมัติ", "การทำงานได้เองตามคำสั่งหรือโปรแกรม"],
    ["PROGRAM", "โปรแกรม", "ชุดคำสั่งที่ใช้สั่งให้คอมพิวเตอร์ทำงาน"],
    ["DATA", "ข้อมูล", "ข้อเท็จจริงที่นำไปประมวลผลได้"],
  ],
  "ประเภทคอมพิวเตอร์": [
    ["SUPERCOMPUTER", "ซูเปอร์คอมพิวเตอร์", "คอมพิวเตอร์สมรรถนะสูงสำหรับงานคำนวณซับซ้อน"],
    ["MAINFRAME", "เมนเฟรม", "คอมพิวเตอร์ขนาดใหญ่ที่รองรับผู้ใช้จำนวนมาก"],
    ["MINICOMPUTER", "มินิคอมพิวเตอร์", "คอมพิวเตอร์ระดับกลางสำหรับงานหลายผู้ใช้"],
    ["MICROCOMPUTER", "ไมโครคอมพิวเตอร์", "คอมพิวเตอร์ขนาดเล็กสำหรับผู้ใช้ทั่วไป"],
    ["DESKTOP", "คอมพิวเตอร์ตั้งโต๊ะ", "คอมพิวเตอร์ที่ออกแบบให้ใช้งานบนโต๊ะ"],
    ["LAPTOP", "แล็ปท็อป", "คอมพิวเตอร์พกพาที่มีจอและแป้นพิมพ์ในตัว"],
    ["TABLET", "แท็บเล็ต", "คอมพิวเตอร์พกพาที่ใช้หน้าจอสัมผัส"],
    ["SMARTPHONE", "สมาร์ตโฟน", "โทรศัพท์ที่ทำงานเสมือนคอมพิวเตอร์ขนาดเล็ก"],
    ["SERVER", "เซิร์ฟเวอร์", "เครื่องที่ให้บริการข้อมูลหรือทรัพยากรแก่เครื่องอื่น"],
    ["EMBEDDED", "ระบบฝังตัว", "คอมพิวเตอร์ที่ฝังอยู่ภายในอุปกรณ์"],
  ],
  "หลักการทำงาน": [
    ["INPUT", "ข้อมูลนำเข้า", "ขั้นตอนรับข้อมูลจากผู้ใช้หรืออุปกรณ์"],
    ["PROCESS", "ประมวลผล", "ขั้นตอนที่ CPU ทำงานกับข้อมูล"],
    ["OUTPUT", "ผลลัพธ์", "ขั้นตอนแสดงผลจากการประมวลผล"],
    ["STORAGE", "จัดเก็บ", "ขั้นตอนบันทึกข้อมูลไว้ใช้งานภายหลัง"],
    ["CPU", "ซีพียู", "หน่วยประมวลผลกลางของคอมพิวเตอร์"],
    ["MEMORY", "หน่วยความจำ", "พื้นที่เก็บข้อมูลที่ใช้ระหว่างการทำงาน"],
    ["CONTROL", "ควบคุม", "ส่วนที่ประสานและควบคุมการทำงานของระบบ"],
    ["ARITHMETIC", "คำนวณเลข", "การคำนวณทางคณิตศาสตร์โดยคอมพิวเตอร์"],
    ["LOGIC", "ตรรกะ", "การดำเนินการเปรียบเทียบและตัดสินใจ"],
    ["REGISTER", "รีจิสเตอร์", "หน่วยเก็บข้อมูลขนาดเล็กและเร็วภายใน CPU"],
  ],
  "องค์ประกอบคอมพิวเตอร์": [
    ["HARDWARE", "ฮาร์ดแวร์", "อุปกรณ์คอมพิวเตอร์ที่จับต้องได้"],
    ["SOFTWARE", "ซอฟต์แวร์", "โปรแกรมและชุดคำสั่งของคอมพิวเตอร์"],
    ["PEOPLEWARE", "บุคลากร", "ผู้ที่เกี่ยวข้องกับการใช้หรือดูแลระบบ"],
    ["DATA", "ข้อมูล", "ข้อเท็จจริงที่นำไปประมวลผลได้"],
    ["PROCEDURE", "ขั้นตอนปฏิบัติงาน", "วิธีการทำงานตามลำดับที่กำหนด"],
    ["CPU", "ซีพียู", "หน่วยประมวลผลกลาง"],
    ["RAM", "แรม", "หน่วยความจำชั่วคราวขณะเครื่องทำงาน"],
    ["ROM", "รอม", "หน่วยความจำที่เก็บข้อมูลถาวรบางประเภท"],
    ["MAINBOARD", "เมนบอร์ด", "แผงวงจรหลักที่เชื่อมต่ออุปกรณ์ต่าง ๆ"],
    ["MONITOR", "จอภาพ", "อุปกรณ์แสดงผลภาพและข้อความ"],
  ],
  "อุปกรณ์ต่อพ่วง": [
    ["KEYBOARD", "แป้นพิมพ์", "อุปกรณ์ป้อนตัวอักษรและคำสั่ง"],
    ["MOUSE", "เมาส์", "อุปกรณ์ควบคุมตัวชี้บนหน้าจอ"],
    ["PRINTER", "เครื่องพิมพ์", "อุปกรณ์พิมพ์ข้อมูลลงบนกระดาษ"],
    ["SCANNER", "สแกนเนอร์", "อุปกรณ์แปลงเอกสารหรือภาพเป็นข้อมูลดิจิทัล"],
    ["SPEAKER", "ลำโพง", "อุปกรณ์ส่งออกเสียง"],
    ["MICROPHONE", "ไมโครโฟน", "อุปกรณ์รับเสียงเข้าสู่คอมพิวเตอร์"],
    ["WEBCAM", "เว็บแคม", "กล้องสำหรับส่งภาพเข้าสู่คอมพิวเตอร์"],
    ["PROJECTOR", "โปรเจกเตอร์", "อุปกรณ์ฉายภาพไปยังจอหรือพื้นผิว"],
    ["JOYSTICK", "จอยสติ๊ก", "อุปกรณ์ควบคุมทิศทางหรือการเล่นเกม"],
    ["HEADPHONE", "หูฟัง", "อุปกรณ์ฟังเสียงส่วนบุคคล"],
  ],
  "ฮาร์ดแวร์": [
    ["PROCESSOR", "หน่วยประมวลผล", "ชิปที่ประมวลผลคำสั่งของคอมพิวเตอร์"],
    ["MOTHERBOARD", "เมนบอร์ด", "แผงวงจรหลักที่เชื่อมต่อชิ้นส่วนต่าง ๆ"],
    ["GRAPHICS", "กราฟิก", "ส่วนที่ประมวลผลภาพและวิดีโอ"],
    ["HARDDISK", "ฮาร์ดดิสก์", "อุปกรณ์จัดเก็บข้อมูลแบบจานแม่เหล็ก"],
    ["SSD", "เอสเอสดี", "อุปกรณ์จัดเก็บข้อมูลแบบหน่วยความจำแฟลช"],
    ["RAM", "แรม", "หน่วยความจำชั่วคราวของเครื่อง"],
    ["POWER", "แหล่งจ่ายไฟ", "อุปกรณ์จ่ายพลังงานให้คอมพิวเตอร์"],
    ["FAN", "พัดลม", "อุปกรณ์ช่วยระบายความร้อน"],
    ["USB", "ยูเอสบี", "มาตรฐานเชื่อมต่อและถ่ายโอนข้อมูล"],
    ["DISPLAY", "จอแสดงผล", "อุปกรณ์แสดงภาพจากคอมพิวเตอร์"],
  ],
  "ซอฟต์แวร์และข้อมูล": [
    ["SOFTWARE", "ซอฟต์แวร์", "โปรแกรมและชุดคำสั่ง"],
    ["SYSTEM", "ระบบ", "ส่วนประกอบที่ทำงานร่วมกันตามเป้าหมาย"],
    ["APPLICATION", "แอปพลิเคชัน", "โปรแกรมสำหรับงานของผู้ใช้"],
    ["OPERATING", "ระบบปฏิบัติการ", "ซอฟต์แวร์หลักที่จัดการเครื่องและโปรแกรม"],
    ["WINDOWS", "วินโดวส์", "ระบบปฏิบัติการจากไมโครซอฟท์"],
    ["LINUX", "ลินุกซ์", "ระบบปฏิบัติการตระกูลโอเพนซอร์ส"],
    ["ANDROID", "แอนดรอยด์", "ระบบปฏิบัติการสำหรับอุปกรณ์พกพา"],
    ["IOS", "ไอโอเอส", "ระบบปฏิบัติการบนอุปกรณ์พกพาของ Apple"],
    ["DATABASE", "ฐานข้อมูล", "ชุดข้อมูลที่จัดเก็บอย่างเป็นระบบ"],
    ["FILE", "ไฟล์", "หน่วยจัดเก็บข้อมูลในคอมพิวเตอร์"],
    ["FOLDER", "โฟลเดอร์", "ที่จัดเก็บและจัดกลุ่มไฟล์"],
    ["BROWSER", "เบราว์เซอร์", "โปรแกรมสำหรับเข้าชมเว็บไซต์"],
    ["DOCUMENT", "เอกสาร", "ไฟล์ที่บรรจุข้อความหรือเนื้อหา"],
    ["SPREADSHEET", "ตารางคำนวณ", "เอกสารที่จัดข้อมูลเป็นแถวและคอลัมน์"],
  ],
  "เครือข่าย": [
    ["ROUTER", "เราเตอร์", "อุปกรณ์ส่งต่อข้อมูลระหว่างเครือข่าย"],
    ["SWITCH", "สวิตช์", "อุปกรณ์เชื่อมต่อเครื่องภายในเครือข่าย"],
    ["MODEM", "โมเด็ม", "อุปกรณ์เชื่อมต่อเครือข่ายกับผู้ให้บริการ"],
    ["SERVER", "เซิร์ฟเวอร์", "เครื่องให้บริการข้อมูลหรือทรัพยากร"],
    ["CLIENT", "ไคลเอนต์", "เครื่องหรือโปรแกรมที่ขอใช้บริการ"],
    ["FIREWALL", "ไฟร์วอลล์", "ระบบควบคุมและกรองการรับส่งข้อมูล"],
    ["ACCESSPOINT", "แอกเซสพอยต์", "อุปกรณ์กระจายสัญญาณเครือข่ายไร้สาย"],
    ["NETWORK", "เครือข่าย", "การเชื่อมต่ออุปกรณ์เพื่อแลกเปลี่ยนข้อมูล"],
    ["ETHERNET", "อีเทอร์เน็ต", "เทคโนโลยีเครือข่ายแบบใช้สาย"],
    ["WIRELESS", "ไร้สาย", "การเชื่อมต่อโดยไม่ใช้สายสัญญาณ"],
    ["REPEATER", "รีพีตเตอร์", "อุปกรณ์ทวนและขยายสัญญาณ"],
    ["GATEWAY", "เกตเวย์", "จุดเชื่อมต่อระหว่างเครือข่ายที่ต่างกัน"],
  ],
};

const AVATARS = ["🐸", "🐱", "🐼", "🦊", "🐯", "🐵", "🐙", "🐲"];
const COLORS = ["#6c63ff", "#ff6b9d", "#00a88f", "#f0a800", "#4776e6", "#e05c45", "#8c55bb", "#2598ab"];
const DIRECTIONS_4 = [[0, 1], [1, 0]];
const DIRECTIONS_8 = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const makeId = () => Math.random().toString(36).slice(2, 9);
const wordList = Object.entries(CATALOG).flatMap(([category, words]) =>
  words.map(([word, meaning, hint]) => ({ word, meaning, hint, category }))
);

function createBoard(words, size, difficulty) {
  const directions = difficulty === "easy" ? DIRECTIONS_4 : DIRECTIONS_8;
  const grid = Array.from({ length: size }, () => Array(size).fill(""));
  const placed = [];
  const candidates = shuffle(words.filter((w) => w.word.length <= size));

  for (const item of candidates) {
    let done = false;
    for (let attempt = 0; attempt < 120 && !done; attempt++) {
      const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);
      const path = Array.from({ length: item.word.length }, (_, i) => [row + dr * i, col + dc * i]);

      const fits = path.every(([r, c], i) =>
        r >= 0 && r < size && c >= 0 && c < size &&
        (!grid[r][c] || grid[r][c] === item.word[i])
      );
      if (!fits) continue;

      path.forEach(([r, c], i) => { grid[r][c] = item.word[i]; });
      placed.push({ ...item, path });
      done = true;
    }
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!grid[r][c]) grid[r][c] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    }
  }
  return { grid, words: placed };
}

function newPlayer(index) {
  return {
    id: makeId(),
    name: `Player ${index + 1}`,
    avatar: AVATARS[index % AVATARS.length],
    color: COLORS[index % COLORS.length],
  };
}

function App() {
  const COMPUTER_CREW = [
    { emoji: "👩🏻‍💻", role: "โปรแกรมเมอร์", detail: "สายเขียนโค้ด" },
    { emoji: "🧑🏻‍🔧", role: "ช่างคอมพิวเตอร์", detail: "ผู้เชี่ยวชาญฮาร์ดแวร์" },
    { emoji: "👨🏻‍💼", role: "ผู้ดูแลเครือข่าย", detail: "เชื่อมต่อทุกระบบ" },
    { emoji: "👩🏻‍🎨", role: "นักออกแบบดิจิทัล", detail: "สร้างสรรค์โลกดิจิทัล" },
  ];
  const [screen, setScreen] = useState("home");
  const [players, setPlayers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("wsb-players"));
      return saved?.length ? saved : [newPlayer(0), newPlayer(1)];
    } catch {
      return [newPlayer(0), newPlayer(1)];
    }
  });
  const [mode, setMode] = useState("together");
  const [category, setCategory] = useState("ทั้งหมด");
  const [difficulty, setDifficulty] = useState("normal");
  const [size, setSize] = useState(10);
  const [wordCount, setWordCount] = useState(8);
  const [turnLength, setTurnLength] = useState(30);
  const [customTime, setCustomTime] = useState(45);
  const [bonusOn, setBonusOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);

  const [boards, setBoards] = useState({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [foundShared, setFoundShared] = useState({});
  const [foundBattle, setFoundBattle] = useState({});
  const [scores, setScores] = useState({});
  const [remaining, setRemaining] = useState(30);
  const [battleTimes, setBattleTimes] = useState({});
  const [paused, setPaused] = useState(false);
  const [selection, setSelection] = useState(null);
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const turnChangeLock = useRef(false);

  useEffect(() => {
    localStorage.setItem("wsb-players", JSON.stringify(players));
  }, [players]);

  const duration = turnLength === "custom" ? Number(customTime) : Number(turnLength);
  const currentPlayer = players[activeIndex];
  const boardKeys = mode === "together" ? ["shared"] : players.map((p) => p.id);

  const setPlayer = (id, patch) =>
    setPlayers((prev) => prev.map((p) => p.id === id ? { ...p, ...patch } : p));

  const makeGame = useCallback(() => {
    const pool = category === "ทั้งหมด"
      ? wordList
      : wordList.filter((w) => w.category === category);
    const eligible = pool.filter((w) => w.word.length <= size);
    const selectedWords = shuffle(eligible).slice(0, Math.min(wordCount, eligible.length));
    const nextBoards = {};

    if (mode === "together") {
      nextBoards.shared = createBoard(selectedWords, size, difficulty);
    } else {
      players.forEach((p) => { nextBoards[p.id] = createBoard(selectedWords, size, difficulty); });
    }

    setBoards(nextBoards);
    setFoundShared({});
    setFoundBattle(Object.fromEntries(players.map((p) => [p.id, {}])));
    setScores(Object.fromEntries(players.map((p) => [p.id, 0])));
    setActiveIndex(0);
    setRemaining(duration);
    setBattleTimes(Object.fromEntries(players.map((p) => [p.id, duration])));
    setPaused(false);
    setSelection(null);
    setMessage("");
    setHint("");
    setRevealed(false);
    setShowAnswers(false);
    setStartedAt(Date.now());
    setElapsed(0);
    setScreen("game");
  }, [category, size, wordCount, mode, players, difficulty, duration]);

  const finishGame = useCallback(() => {
    setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    setPaused(true);
    setSelection(null);
    setScreen("summary");
  }, [startedAt]);

  // useEffect(() => {
  //   if (screen !== "game" || paused) return undefined;
  //   const timer = window.setInterval(() => {
  //     if (mode === "together") {
  //       setRemaining((prev) => {
  //         if (prev <= 1) {
  //           setActiveIndex((index) => (index + 1) % players.length);
  //           setMessage("หมดเวลา! ถึงตาถัดไปแล้ว");
  //           return duration;
  //         }
  //         return prev - 1;
  //       });
  //     } else {
  //       setBattleTimes((prev) => {
  //         const next = { ...prev };
  //         players.forEach((p) => { next[p.id] = Math.max(0, (next[p.id] ?? duration) - 1); });
  //         if (players.every((p) => next[p.id] <= 0)) {
  //           setElapsed(Math.floor((Date.now() - startedAt) / 1000));
  //           setPaused(true);
  //           setScreen("summary");
  //         }
  //         return next;
  //       });
  //     }
  //   }, 1000);
  //   return () => window.clearInterval(timer);
  // }, [screen, paused, mode, players, duration, startedAt]);

  // useEffect(() => {
  //   if (screen !== "game" || paused || mode !== "together") return;
  //   setRemaining(duration);
  // }, [activeIndex, screen, paused, mode, duration]);

  // นับเวลาถอยหลัง
useEffect(() => {
  if (screen !== "game" || paused) return undefined;

  const timer = window.setInterval(() => {
    if (mode === "together") {
      // ลดเวลาอย่างเดียว ไม่เปลี่ยนเทิร์นจากภายใน state updater
      setRemaining((current) => Math.max(0, current - 1));
      return;
    }

    // ตัวจับเวลาแยกของแต่ละคนใน Battle Mode
    setBattleTimes((current) => {
      const next = { ...current };

      players.forEach((player) => {
        next[player.id] = Math.max(0, (current[player.id] ?? duration) - 1);
      });

      if (players.every((player) => next[player.id] <= 0)) {
        setElapsed(Math.floor((Date.now() - startedAt) / 1000));
        setPaused(true);
        setScreen("summary");
      }

      return next;
    });
  }, 1000);

  return () => window.clearInterval(timer);
}, [screen, paused, mode, players, duration, startedAt]);

// เมื่อเวลาหมด ให้เปลี่ยนไปยังผู้เล่นคนถัดไป
useEffect(() => {
  if (
    screen !== "game" ||
    paused ||
    mode !== "together" ||
    remaining !== 0 ||
    players.length === 0 ||
    turnChangeLock.current
  ) {
    return;
  }

  turnChangeLock.current = true;

  setMessage("หมดเวลา! ถึงตาถัดไปแล้ว");
  setSelection(null);
  setActiveIndex((index) => (index + 1) % players.length);
  setRemaining(duration);

  // ปลดล็อกเมื่อเริ่มนับเวลาของเทิร์นใหม่
  const unlock = window.setTimeout(() => {
    turnChangeLock.current = false;
  }, 0);

  return () => window.clearTimeout(unlock);
}, [remaining, screen, paused, mode, players.length, duration]);

  const getFound = (playerId) => mode === "together" ? foundShared : (foundBattle[playerId] || {});

  const submitSelection = useCallback(() => {
    if (!selection) return;
    const key = selection.boardKey;
    const board = boards[key];
    if (!board) { setSelection(null); return; }

    const { start, end, playerId } = selection;
    const drRaw = end[0] - start[0];
    const dcRaw = end[1] - start[1];
    const steps = Math.max(Math.abs(drRaw), Math.abs(dcRaw));
    if (steps === 0 || (drRaw !== 0 && dcRaw !== 0 && Math.abs(drRaw) !== Math.abs(dcRaw))) {
      setMessage("เลือกแนวเส้นตรงหรือแนวทแยงนะ");
      setSelection(null);
      return;
    }

    const dr = Math.sign(drRaw);
    const dc = Math.sign(dcRaw);
    const letters = Array.from({ length: steps + 1 }, (_, i) =>
      board.grid[start[0] + dr * i]?.[start[1] + dc * i] || ""
    ).join("");
    const reversed = letters.split("").reverse().join("");
    const found = mode === "together" ? foundShared : (foundBattle[playerId] || {});
    const match = board.words.find((w) =>
      (w.word === letters || w.word === reversed) && !found[w.word]
    );

    if (!match) {
      setMessage("ยังไม่ใช่คำศัพท์ที่ซ่อนอยู่ ลองอีกครั้ง!");
      setSelection(null);
      return;
    }

    const ownerId = mode === "together" ? currentPlayer?.id : playerId;
    const player = players.find((p) => p.id === ownerId);
    const bonus = bonusOn && match.word.length >= 8 ? 5 : 0;
    const nextFound = { ...found, [match.word]: ownerId };

    if (mode === "together") {
      setFoundShared(nextFound);
    } else {
      setFoundBattle((prev) => ({ ...prev, [ownerId]: nextFound }));
    }
    setScores((prev) => ({ ...prev, [ownerId]: (prev[ownerId] || 0) + 10 + bonus }));
    setMessage(`${player?.avatar || "⭐"} พบ ${match.word}! +${10 + bonus} คะแนน`);
    setSelection(null);

    if (soundOn) {
      try {
        const audio = new AudioContext();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.frequency.value = 660;
        gain.gain.value = 0.04;
        oscillator.start();
        oscillator.stop(audio.currentTime + 0.12);
        oscillator.onended = () => audio.close();
      } catch { /* เสียงเป็นส่วนเสริม ไม่กระทบการเล่น */ }
    }

    const totalWords = board.words.length;
    const foundCount = Object.keys(nextFound).length;
    const solved = totalWords > 0 && foundCount >= totalWords;
    if (solved) {
      setScores((prev) => ({ ...prev, [ownerId]: (prev[ownerId] || 0) + 20 }));
      setMessage(`${player?.avatar || "🏆"} ค้นพบครบทุกคำ! โบนัส +20`);
      window.setTimeout(finishGame, 700);
    }
  }, [selection, boards, mode, foundShared, foundBattle, currentPlayer, players, bonusOn, soundOn, finishGame]);

  useEffect(() => {
    const onUp = () => { if (selection) submitSelection(); };
    window.addEventListener("pointerup", onUp);
    return () => window.removeEventListener("pointerup", onUp);
  }, [selection, submitSelection]);

  const rankings = useMemo(() => {
    return [...players].map((p) => {
      const found = getFound(p.id);
      const boardKey = mode === "together" ? "shared" : p.id;
      const total = boards[boardKey]?.words.length || 0;
      return {
        ...p,
        score: scores[p.id] || 0,
        foundCount: Object.keys(found).length,
        total,
        time: mode === "together" ? elapsed : duration - (battleTimes[p.id] ?? duration),
      };
    }).sort((a, b) => b.score - a.score || b.foundCount - a.foundCount || a.time - b.time);
  }, [players, scores, foundShared, foundBattle, boards, mode, elapsed, duration, battleTimes]);

  const startSelection = (boardKey, playerId, row, col) => {
    if (paused || screen !== "game") return;
    if (mode === "together" && playerId !== currentPlayer?.id) return;
    setSelection({ boardKey, playerId, start: [row, col], end: [row, col] });
  };

  const updateSelection = (boardKey, row, col) => {
    setSelection((prev) => prev?.boardKey === boardKey ? { ...prev, end: [row, col] } : prev);
  };

  const cellIsSelected = (boardKey, row, col) => {
    if (!selection || selection.boardKey !== boardKey) return false;
    const [r1, c1] = selection.start;
    const [r2, c2] = selection.end;
    const dr = Math.sign(r2 - r1);
    const dc = Math.sign(c2 - c1);
    const steps = Math.max(Math.abs(r2 - r1), Math.abs(c2 - c1));
    return Array.from({ length: steps + 1 }, (_, i) => `${r1 + dr * i},${c1 + dc * i}`)
      .includes(`${row},${col}`);
  };

  const isRevealedCell = (boardKey, row, col) => {
    if (!revealed) return false;
    return (boards[boardKey]?.words || []).some((w) =>
      !(mode === "together" ? foundShared[w.word] : foundBattle[boardKey]?.[w.word]) &&
      w.path.some(([r, c]) => r === row && c === col)
    );
  };

  const foundColorAt = (boardKey, row, col) => {
    const board = boards[boardKey];
    if (!board) return null;
    const found = mode === "together" ? foundShared : foundBattle[boardKey] || {};
    const word = board.words.find((w) => found[w.word] && w.path.some(([r, c]) => r === row && c === col));
    return word ? players.find((p) => p.id === found[word.word])?.color : null;
  };

  const activeHint = () => {
    const key = mode === "together" ? "shared" : currentPlayer?.id;
    const board = boards[key];
    const found = mode === "together" ? foundShared : foundBattle[key] || {};
    const word = board?.words.find((w) => !found[w.word]);
    setHint(word ? `คำใบ้: ${word.hint}` : "พบครบทุกคำแล้ว!");
  };

  const revealAnswers = () => {
    setRevealed(true);
    setHint("แสดงตำแหน่งคำที่ยังไม่พบแล้ว — คำที่เฉลยจะไม่ได้คะแนน");
  };

  const adjustDifficulty = (value) => {
    setDifficulty(value);
    setSize(value === "easy" ? 8 : value === "hard" ? 12 : 10);
  };

  const beginSetup = () => setScreen("setup");

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setScreen("home")} aria-label="กลับหน้าหลัก">
          <span className="brand-mark">🖥</span><span>WORD SEARCH <b>BATTLE</b></span>
        </button>
        <div className="top-actions">
          <button className="icon-btn" onClick={() => setSoundOn((v) => !v)} title="เปิด/ปิดเสียง">
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <span className="top-chip">ศึกค้นหาคำศัพท์คอมพิวเตอร์</span>
        </div>
      </header>

      {screen === "home" && (
        <section className="hero page">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> ARCADE LEARNING GAME</span>
            <h1>พร้อมลุย<br /><span>ศึกค้นหาคำศัพท์?</span></h1>
            <p>ตามหาคำศัพท์คอมพิวเตอร์ให้เจอก่อนหมดเวลา แข่งกับเพื่อนหรือฝึกคนเดียวก็ได้!</p>
            <div className="hero-buttons">
              <button className="btn primary" onClick={beginSetup}><Play size={18} fill="currentColor" /> START GAME</button>
              <button className="btn secondary" onClick={() => setScreen("how")}><HelpCircle size={18} /> วิธีเล่น</button>
            </div>
            <div className="hero-tags"><span>🎮 2 โหมดเกม</span><span>🧠 8 หมวดคำศัพท์</span><span>👾 เล่นหลายคน</span></div>
          </div>
          <div className="crew-showcase">
            <div className="crew-heading">
              <span className="crew-badge">OUR COMPUTER CREW</span>
              <h2>ทีมพร้อมลุย!</h2>
              <p>เลือกบทบาท แล้วออกไปล่าคำศัพท์</p>
            </div>

            <div className="crew-grid">
              {COMPUTER_CREW.map((member, index) => (
                <article className={`crew-card crew-card-${index + 1}`} key={member.role}>
                  <div className="crew-avatar-stage" aria-hidden="true">
                    <span className="crew-avatar">{member.emoji}</span>
                    <span className="crew-avatar-shadow" />
                  </div>
                  <b>{member.role}</b>
                  <small>{member.detail}</small>
                </article>
              ))}
            </div>

            <div className="crew-caption">💡 ความรู้ด้านคอมพิวเตอร์ รวมพลังกันแล้ว!</div>
          </div>
          {/* <ComputerCrew /> */}

          <div className="home-footer"><span>เรียนรู้ให้ไว</span><b>·</b><span>ค้นหาให้เจอ</span><b>·</b><span>คว้าชัยไปด้วยกัน</span></div>
        </section>
      )}

      {screen === "how" && (
        <section className="page narrow-page">
          <button className="back-link" onClick={() => setScreen("home")}><ArrowLeft size={17} /> กลับหน้าหลัก</button>
          <h1>วิธีเล่น <span className="purple">WORD SEARCH BATTLE</span></h1>
          <div className="how-grid">
            <article className="panel"><strong>1. ตั้งทีม</strong><p>เพิ่มผู้เล่น ตั้งชื่อ เลือกอวาตาร์และสีประจำตัว</p></article>
            <article className="panel"><strong>2. เลือกโหมด</strong><p>เล่นผลัดกันบนกระดานเดียว หรือแข่งพร้อมกันบนกระดานแยก</p></article>
            <article className="panel"><strong>3. ลากหาคำ</strong><p>กดช่องแรกแล้วลากไปยังช่องสุดท้ายของคำ แนวนอน แนวตั้ง หรือแนวทแยง</p></article>
            <article className="panel"><strong>4. สะสมคะแนน</strong><p>พบคำได้ 10 คะแนน คำยาวตั้งแต่ 8 ตัวอักษรได้โบนัสอีก 5 คะแนน</p></article>
          </div>
          <button className="btn primary" onClick={beginSetup}>เริ่มเล่น <Play size={17} /></button>
        </section>
      )}

      {screen === "setup" && (
        <section className="page setup-page">
          <button className="back-link" onClick={() => setScreen("home")}><ArrowLeft size={17} /> หน้าหลัก</button>
          <div className="section-heading"><span className="eyebrow">LET'S BUILD YOUR TEAM</span><h1>เตรียมผู้เล่นและเกม</h1><p>เพิ่มผู้เล่นได้ตามต้องการ — เล่นคนเดียวก็สนุกได้</p></div>
          <div className="setup-grid">
            <section className="panel players-panel">
              <div className="panel-heading"><h2>👥 ผู้เล่น <span className="muted">({players.length})</span></h2>
                <button className="btn small primary" onClick={() => setPlayers((prev) => [...prev, newPlayer(prev.length)])}><Plus size={16} /> เพิ่มผู้เล่น</button>
              </div>
              <div className="player-list">
                {players.map((p, i) => (
                  <div className="player-edit" key={p.id}>
                    <span className="player-avatar" style={{ background: `${p.color}20` }}>{p.avatar}</span>
                    <input aria-label={`ชื่อผู้เล่น ${i + 1}`} value={p.name}
                      onChange={(e) => setPlayer(p.id, { name: e.target.value })} maxLength={18} />
                    <div className="avatar-picker">{AVATARS.slice(0, 5).map((a) =>
                      <button key={a} className={p.avatar === a ? "avatar-choice chosen" : "avatar-choice"} onClick={() => setPlayer(p.id, { avatar: a })}>{a}</button>
                    )}</div>
                    <div className="color-picker">{COLORS.slice(0, 6).map((c) =>
                      <button key={c} aria-label="เลือกสีผู้เล่น" className="color-dot" style={{ background: c, outline: p.color === c ? "2px solid #29264a" : "none" }} onClick={() => setPlayer(p.id, { color: c })} />
                    )}</div>
                    <button className="delete-btn" disabled={players.length <= 1} onClick={() => setPlayers((prev) => prev.filter((x) => x.id !== p.id))} title="ลบผู้เล่น"><X size={17} /></button>
                  </div>
                ))}
              </div>
            </section>
            <section className="panel settings-panel">
              <h2>⚙️ ตั้งค่าเกม</h2>
              <label className="field-label">โหมดการเล่น</label>
              <div className="mode-options">
                <button className={mode === "together" ? "mode-option selected" : "mode-option"} onClick={() => setMode("together")}><span>🤝</span><b>PLAY TOGETHER</b><small>ผลัดกันเล่นบนกระดานเดียว</small></button>
                <button className={mode === "battle" ? "mode-option selected" : "mode-option"} onClick={() => setMode("battle")}><span>⚔️</span><b>BATTLE MODE</b><small>แข่งพร้อมกัน กระดานแยก</small></button>
              </div>
              <label className="field-label" htmlFor="category">หมวดคำศัพท์</label>
              <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>ทั้งหมด</option>{Object.keys(CATALOG).map((c) => <option key={c}>{c}</option>)}
              </select>
              <label className="field-label">ระดับความยาก</label>
              <div className="segmented">
                {[["easy", "EASY · 8×8"], ["normal", "NORMAL · 10×10"], ["hard", "HARD · 12×12"]].map(([v, label]) =>
                  <button key={v} className={difficulty === v ? "active" : ""} onClick={() => adjustDifficulty(v)}>{label}</button>
                )}
              </div>
              <div className="fields-row">
                <div><label className="field-label" htmlFor="count">จำนวนคำ</label>
                  <select id="count" value={wordCount} onChange={(e) => setWordCount(Number(e.target.value))}>{[4, 6, 8, 10, 12].map((n) => <option key={n} value={n}>{n} คำ</option>)}</select>
                </div>
                <div><label className="field-label" htmlFor="time">เวลา</label>
                  <select id="time" value={turnLength} onChange={(e) => setTurnLength(e.target.value === "custom" ? "custom" : Number(e.target.value))}>
                    {[15, 30, 45, 60, 90].map((n) => <option key={n} value={n}>{n} วินาที</option>)}<option value="custom">กำหนดเอง</option>
                  </select>
                </div>
              </div>
              {turnLength === "custom" && <label className="field-label">กำหนดเวลา (วินาที)<input type="number" min="5" max="300" value={customTime} onChange={(e) => setCustomTime(Math.max(5, Number(e.target.value)))} /></label>}
              <label className="toggle-row"><input type="checkbox" checked={bonusOn} onChange={(e) => setBonusOn(e.target.checked)} /> โบนัสคำยาว (+5 คะแนน)</label>
              <button className="btn primary full" onClick={makeGame}><Play size={18} fill="currentColor" /> เริ่มเกม</button>
            </section>
          </div>
        </section>
      )}

      {screen === "game" && (
        <section className="page game-page">
          <div className="game-topline">
            <button className="back-link" onClick={() => { setPaused(true); setScreen("setup"); }}><ArrowLeft size={17} /> ตั้งค่า</button>
            <div className="game-actions">
              <button className="btn small secondary" onClick={() => setPaused((v) => !v)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "เล่นต่อ" : "พักเกม"}</button>
              <button className="btn small ghost" onClick={makeGame}><RotateCcw size={16} /> เกมใหม่</button>
            </div>
          </div>
          <div className="game-heading">
            <div><span className="eyebrow">{mode === "together" ? "🤝 PLAY TOGETHER" : "⚔️ BATTLE MODE"}</span><h1>{mode === "together" ? "ถึงตาของ " : "ค้นหาให้ครบก่อน!"}{mode === "together" && currentPlayer && <span style={{ color: currentPlayer.color }}>{currentPlayer.name} {currentPlayer.avatar}</span>}</h1></div>
            {mode === "together" && <div className={remaining <= 5 ? "timer urgent" : "timer"}><Clock3 size={21} /><b>00:{String(remaining).padStart(2, "0")}</b></div>}
          </div>
          {message && <div className="feedback"><Sparkles size={17} /> {message}</div>}
          {hint && <div className="hint-line"><Lightbulb size={16} /> {hint}</div>}

          {mode === "together" ? (
            <div className="play-layout">
              <BoardPanel
                boardKey="shared" board={boards.shared} players={players} found={foundShared}
                paused={paused} selection={selection} cellIsSelected={cellIsSelected}
                isRevealedCell={isRevealedCell} foundColorAt={foundColorAt}
                onStart={(r, c) => startSelection("shared", currentPlayer?.id, r, c)}
                onEnter={(r, c) => updateSelection("shared", r, c)}
                onHint={activeHint} onReveal={revealAnswers}
              />
              <aside className="sidebar">
                <div className="panel turn-card" style={{ borderTop: `5px solid ${currentPlayer?.color}` }}>
                  <span className="muted">กำลังเล่น · เทิร์น {activeIndex + 1}/{players.length}</span>
                  <div className="turn-player"><span className="big-avatar">{currentPlayer?.avatar}</span><div><b>{currentPlayer?.name}</b><strong>{scores[currentPlayer?.id] || 0} <small>PTS</small></strong></div></div>
                </div>
                <div className="panel"><h3>🏆 คะแนนผู้เล่น</h3>{players.map((p) => <div className="score-row" key={p.id}><span>{p.avatar} {p.name}</span><b style={{ color: p.color }}>{scores[p.id] || 0}</b></div>)}</div>
                <WordList board={boards.shared} found={foundShared} />
              </aside>
            </div>
          ) : (
            <div className={`battle-grid ${players.length > 2 ? "many-boards" : ""}`}>
              {players.map((p) => (
                <div className="battle-card panel" key={p.id} style={{ "--player-color": p.color }}>
                  <div className="battle-card-head"><div><span className="battle-avatar">{p.avatar}</span><b>{p.name}</b></div><div className={(battleTimes[p.id] || 0) <= 5 ? "mini-timer urgent" : "mini-timer"}><Clock3 size={15} /> 00:{String(battleTimes[p.id] ?? duration).padStart(2, "0")}</div></div>
                  <div className="battle-stats"><span>⭐ {scores[p.id] || 0} คะแนน</span><span>🔎 {Object.keys(foundBattle[p.id] || {}).length}/{boards[p.id]?.words.length || 0} คำ</span></div>
                  <BoardPanel
                    compact boardKey={p.id} board={boards[p.id]} players={players} found={foundBattle[p.id] || {}}
                    paused={paused} selection={selection} cellIsSelected={cellIsSelected}
                    isRevealedCell={isRevealedCell} foundColorAt={foundColorAt}
                    onStart={(r, c) => startSelection(p.id, p.id, r, c)}
                    onEnter={(r, c) => updateSelection(p.id, r, c)}
                    onHint={() => { const word = boards[p.id]?.words.find((w) => !foundBattle[p.id]?.[w.word]); setHint(word ? `${p.name}: ${word.hint}` : `${p.name}: พบครบแล้ว`); }}
                    onReveal={revealAnswers}
                  />
                  <WordList board={boards[p.id]} found={foundBattle[p.id] || {}} compact />
                </div>
              ))}
            </div>
          )}

          {paused && <div className="pause-overlay"><div className="panel pause-card"><span>⏸️</span><h2>พักเกมอยู่</h2><p>พร้อมแล้วกดเล่นต่อได้เลย</p><button className="btn primary" onClick={() => setPaused(false)}><Play size={17} /> เล่นต่อ</button></div></div>}
        </section>
      )}

      {screen === "summary" && (
        <section className="page summary-page">
          <div className="summary-hero"><div className="trophy">🏆</div><span className="eyebrow">BATTLE COMPLETE</span><h1>จบเกม!</h1><p>{rankings[0]?.avatar} ผู้ชนะคือ <b>{rankings[0]?.name}</b></p></div>
          <div className="panel leaderboard">
            <h2>🏅 ตารางคะแนน</h2>
            <div className="leader-head"><span>อันดับ</span><span>ผู้เล่น</span><span>พบคำ</span><span>คะแนน</span><span>เวลา</span></div>
            {rankings.map((p, i) => <div className="leader-row" key={p.id}>
              <b className={`rank rank-${i + 1}`}>{i === 0 ? "👑" : i + 1}</b>
              <span className="leader-player"><i style={{ background: `${p.color}22` }}>{p.avatar}</i><b>{p.name}</b></span>
              <span>{p.foundCount}/{p.total}</span><b style={{ color: p.color }}>{p.score}</b><span>{p.time}s</span>
            </div>)}
          </div>
          <div className="summary-actions">
            <button className="btn primary" onClick={makeGame}><RotateCcw size={17} /> เล่นอีกครั้ง</button>
            <button className="btn secondary" onClick={() => { setShowAnswers((v) => !v); setRevealed(true); }}>{showAnswers ? "ซ่อนเฉลย" : "ดูเฉลย"}</button>
            <button className="btn ghost" onClick={beginSetup}>ตั้งเกมใหม่</button>
            <button className="btn ghost" onClick={() => setScreen("home")}>หน้าหลัก</button>
          </div>
          {showAnswers && <div className="answers-grid">{(boards.shared || boards[players[0]?.id])?.words.map((w) =>
            <article className="panel answer-card" key={w.word}><b>{w.word}</b><span>{w.meaning}</span><small>{w.category}</small></article>
          )}</div>}
          <div className="summary-mascot">
  👩🏻‍💻 <span>ทีมของคุณเก่งมาก! นักล่าคำศัพท์ตัวจริง!</span> ✨
</div>

        </section>
      )}
    </main>
  );
}

function BoardPanel({
  board, boardKey, compact = false, players, found, paused, selection,
  cellIsSelected, isRevealedCell, foundColorAt, onStart, onEnter, onHint, onReveal
}) {
  if (!board) return <div className="panel">กำลังสร้างกระดาน...</div>;
  const count = board.grid.length;
  return (
    <div className={`board-panel panel ${compact ? "compact-board" : ""}`}>
      {!compact && <div className="board-toolbar"><div><b>🔎 กระดานคำศัพท์</b><span>{count} × {count} · ลากเพื่อเลือกคำ</span></div>
        <div className="board-buttons"><button className="btn small secondary" onClick={onHint}><Lightbulb size={15} /> คำใบ้</button><button className="btn small ghost" onClick={onReveal}>เฉลย</button></div>
      </div>}
      <div className="grid-wrap">
        <div className="letter-grid" style={{ "--grid-size": count }}>
          {board.grid.map((row, r) => row.map((letter, c) => {
            const color = foundColorAt(boardKey, r, c);
            const selected = cellIsSelected(boardKey, r, c);
            const reveal = isRevealedCell(boardKey, r, c);
            return <div
              key={`${r}-${c}`}
              className={`letter-cell ${selected ? "selected-cell" : ""} ${reveal ? "revealed-cell" : ""}`}
              style={color ? { "--found-color": color, background: `${color}36`, color } : undefined}
              data-cell={`${r},${c}`}
              onPointerDown={(e) => { e.preventDefault(); onStart(r, c); }}
              onPointerEnter={() => onEnter(r, c)}
            >{letter}</div>;
          }))}
        </div>
      </div>
      {!compact && <div className="board-legend">{players.map((p) => <span key={p.id}><i style={{ background: p.color }} />{p.avatar} {p.name}</span>)}</div>}
      {compact && <div className="compact-controls"><button className="btn small secondary" onClick={onHint}><Lightbulb size={14} /> คำใบ้</button><button className="btn small ghost" onClick={onReveal}>เฉลย</button></div>}
      {paused && <div className="board-disabled">พักเกม</div>}
    </div>
  );
}

function WordList({ board, found, compact = false }) {
  if (!board) return null;
  return (
    <div className={`panel word-list ${compact ? "word-list-compact" : ""}`}>
      <h3>📚 คำศัพท์ <span className="muted">{Object.keys(found).length}/{board.words.length}</span></h3>
      <div className="word-items">{board.words.map((w) =>
        <div className={found[w.word] ? "word-item found-word" : "word-item"} key={w.word}>
          <span className="word-check">{found[w.word] ? "✓" : "○"}</span><div><b>{w.word}</b><small>{w.meaning}</small></div>
        </div>
      )}</div>
    </div>
  );
}

export default App;