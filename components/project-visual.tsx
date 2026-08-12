type ProjectVisualProps = {
  type: "timegeist" | "flyingtoast" | "tallyspark" | "clocky" | "guardy";
};

export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === "timegeist") {
    return (
      <div className="product-scene timegeist-scene" aria-hidden="true">
        <div className="scene-lockup scene-lockup--timegeist">
          <img src="/assets/timegeist-avatar.svg" alt="" />
          <strong>timegeist</strong>
        </div>
        <div className="geist-ghost" />
        <div className="geist-app">
          <div className="mock-window-bar"><i /><i /><i /><span>Today · Tuesday</span></div>
          <div className="geist-summary">
            <span>Billable today</span>
            <strong>6h 25m</strong>
            <em>€ 802.00</em>
          </div>
          <div className="geist-list">
            <div><b>09:30</b><span><i className="pink" />Product review</span><em>1h 20m</em></div>
            <div><b>11:15</b><span><i className="purple" />Client work</span><em>2h 05m</em></div>
            <div><b>14:00</b><span><i className="blue" />Build & review</span><em>3h 00m</em></div>
          </div>
        </div>
        <span className="mascot-shadow mascot-shadow--timegeist" />
        <img className="scene-avatar scene-avatar--timegeist" src="/assets/timegeist-avatar.svg" alt="" />
      </div>
    );
  }

  if (type === "flyingtoast") {
    return (
      <div className="product-scene toast-scene" aria-hidden="true">
        <div className="scene-lockup scene-lockup--toast">
          <img src="/assets/flyingtoast-avatar.svg" alt="" />
          <strong>FlyingToast</strong>
        </div>
        <div className="toast-cloud toast-cloud--one" />
        <div className="toast-cloud toast-cloud--two" />
        <div className="toast-cloud toast-cloud--three" />
        <div className="toast-card toast-card--back"><span>Queued</span><i /><i /><i /></div>
        <div className="toast-card toast-card--front"><span>Ready to fly</span><strong>Social, on autopilot.</strong><div className="toast-progress"><i /></div></div>
        <img className="toast-avatar" src="/assets/flyingtoast-flying.svg" alt="" />
      </div>
    );
  }

  if (type === "tallyspark") {
    return (
      <div className="product-scene tally-scene" aria-hidden="true">
        <div className="tally-brand"><img src="/assets/tallyspark-avatar.svg" alt="" /><strong>TallySpark</strong></div>
        <div className="tally-chat">
          <div className="tally-chat__bubble tally-chat__bubble--user">
            What’s still outstanding this month?
          </div>
          <div className="tally-chat__answer">
            <div className="tally-chat__typing"><i /><i /><i /></div>
            <div className="tally-chat__bubble tally-chat__bubble--bot">
              <strong><em>€ 6,240</em> open · 3 invoices</strong>
              <small>Oldest: Northstar Studio · 12 days</small>
              <b>Send reminders <i>↗</i></b>
            </div>
          </div>
        </div>
        <span className="mascot-shadow mascot-shadow--tally" />
        <img className="tally-avatar" src="/assets/tallyspark-avatar.svg" alt="" />
      </div>
    );
  }

  if (type === "clocky") {
    return (
      <div className="product-scene clocky-scene" aria-hidden="true">
        <div className="clocky-brand"><img src="/assets/clocky-avatar.svg" alt="" /><strong>Clocky</strong><span>for Discord</span></div>
        <div className="clocky-dashboard">
          <div className="mock-window-bar"><i /><i /><i /><span>Duty panel</span></div>
          <div className="clocky-member">
            <span>JV</span>
            <div>
              <strong>Justin</strong>
              <small className="clocky-status">
                <span className="clocky-state clocky-state--work">Working · # pixelheads</span>
                <span className="clocky-state clocky-state--break">On break · 14 min</span>
              </small>
            </div>
            <em>
              <i className="clocky-live" />
              01:42:
              <span className="clocky-secs">
                <span className="clocky-secs__track"><b>18</b><b>19</b><b>20</b><b>21</b><b>22</b><b>23</b></span>
              </span>
            </em>
          </div>
          <div className="clocky-member clocky-member--ghost"><span>MK</span><div><strong>Mika</strong><small>Working · # support</small></div><em>00:58:04</em></div>
          <div className="clocky-actions"><b>Take a break</b><b>Check out</b></div>
        </div>
        <span className="mascot-shadow mascot-shadow--clocky" />
        <img className="clocky-hero-icon" src="/assets/clocky-avatar.svg" alt="" />
      </div>
    );
  }

  return (
    <div className="product-scene guardy-scene" aria-hidden="true">
      <div className="guardy-grid" />
      <div className="scene-lockup scene-lockup--guardy">
        <img src="/assets/guardy-avatar.svg" alt="" />
        <strong>Guardy</strong>
      </div>
      <div className="guardy-panel">
        <div className="mock-window-bar"><i /><i /><i /><span>Moderation queue</span></div>
        <div className="guardy-event guardy-event--new"><i className="guardy-event__dot" /><span><strong>Raid attempt blocked</strong><small>12 accounts quarantined at the gate</small></span><em>Now</em></div>
        <div className="guardy-event"><i className="guardy-event__dot" /><span><strong>Spam wave contained</strong><small>24 messages removed · 3 users cooled down</small></span><em>1m</em></div>
        <div className="guardy-event guardy-event--old"><i className="guardy-event__dot guardy-event__dot--blue" /><span><strong>Rule check complete</strong><small>No action needed</small></span><em>3m</em></div>
      </div>
      <span className="mascot-shadow mascot-shadow--guardy" />
      <img className="guardy-avatar" src="/assets/guardy-avatar.svg" alt="" />
    </div>
  );
}
