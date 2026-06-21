import { Activity, BriefcaseBusiness, CheckCircle2, Dumbbell } from "lucide-react";

function Stats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.isDone).length;
  const pending = total - completed;
  const physical = tasks.filter((task) => task.category === "physical").length;
  const work = tasks.filter((task) => task.category === "work").length;
  const progress = total ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="stats-grid">
      <div className="stat-card">
        <Activity />
        <span>Total</span>
        <strong>{total}</strong>
      </div>
      <div className="stat-card">
        <CheckCircle2 />
        <span>Done</span>
        <strong>{completed}</strong>
      </div>
      <div className="stat-card">
        <BriefcaseBusiness />
        <span>Work</span>
        <strong>{work}</strong>
      </div>
      <div className="stat-card">
        <Dumbbell />
        <span>Physical</span>
        <strong>{physical}</strong>
      </div>
      <div className="progress-card">
        <div>
          <span>Daily Progress</span>
          <strong>{progress}%</strong>
          <small>{pending} task{pending === 1 ? "" : "s"} pending</small>
        </div>
        <div className="progress-bar">
          <div style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  );
}

export default Stats;
