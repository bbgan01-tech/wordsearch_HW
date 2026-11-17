import Spline from "@splinetool/react-spline";
import "./ComputerCrew.css";

const sceneUrl = import.meta.env.VITE_SPLINE_SCENE_URL;

const crew = [
  { emoji: "👩🏻‍💻", role: "โปรแกรมเมอร์", detail: "สายเขียนโค้ด" },
  { emoji: "🧑🏻‍🔧", role: "ช่างคอมพิวเตอร์", detail: "ผู้เชี่ยวชาญฮาร์ดแวร์" },
  { emoji: "👨🏻‍💼", role: "ผู้ดูแลเครือข่าย", detail: "เชื่อมต่อทุกระบบ" },
  { emoji: "👩🏻‍🎨", role: "นักออกแบบดิจิทัล", detail: "สร้างสรรค์โลกดิจิทัล" },
];

export default function ComputerCrew() {
  return (
    <section className="crew-showcase" aria-label="ทีมบุคลากรคอมพิวเตอร์">
      <header className="crew-heading">
        <span className="crew-badge">MEET THE COMPUTER CREW</span>
        <h2>ทีมพร้อมลุย!</h2>
        <p>รวมพลังบุคลากรคอมพิวเตอร์ ออกตามหาคำศัพท์</p>
      </header>

      {sceneUrl ? (
        <div className="crew-spline">
          <Spline scene={sceneUrl} />
        </div>
      ) : (
        <div className="crew-grid">
          {crew.map((member, index) => (
            <article className={`crew-card crew-card-${index + 1}`} key={member.role}>
              <div className="crew-avatar-stage">
                <span className="crew-avatar" aria-hidden="true">{member.emoji}</span>
                <span className="crew-avatar-shadow" />
              </div>
              <b>{member.role}</b>
              <small>{member.detail}</small>
            </article>
          ))}
        </div>
      )}

      <div className="crew-caption">
        <span>💻 เรียนรู้</span>
        <span>🔎 ค้นหา</span>
        <span>🏆 คว้าชัย</span>
      </div>
    </section>
  );
}