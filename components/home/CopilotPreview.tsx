import { Bot } from "lucide-react";
import { lifecycle } from "@/components/home/lifecycle";

const stages = lifecycle.map((stage) => stage.label);
const currentStage = 3;

export default function CopilotPreview() {
  return (
    <figure className="copilot">
      <div className="copilot__header">
        <span className="copilot__mark" aria-hidden="true">
          <Bot className="copilot__mark-icon" />
        </span>
        <div className="copilot__heading">
          <p className="copilot__name">RoofX Copilot</p>
          <p className="copilot__context">
            Miller residence · Full replacement
          </p>
        </div>
        <span className="copilot__live">
          <span className="copilot__live-dot" aria-hidden="true" />
          Live
        </span>
      </div>

      <div className="copilot__progress">
        <div className="copilot__progress-meta">
          <span>Project stage</span>
          <span className="copilot__progress-current">
            Step {currentStage + 1} of {stages.length} · {stages[currentStage]}
          </span>
        </div>
        <ol className="copilot__steps">
          {stages.map((stage, i) => {
            const status =
              i < currentStage
                ? "done"
                : i === currentStage
                  ? "current"
                  : "upcoming";
            return (
              <li
                className={`copilot__step copilot__step--${status}`}
                key={stage}
              >
                <span className="sr-only">
                  {stage}:{" "}
                  {status === "done"
                    ? "complete"
                    : status === "current"
                      ? "in progress"
                      : "not started"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="copilot__thread">
        <p className="copilot__message copilot__message--user">
          Which new lead should I call first?
        </p>
        <div className="copilot__message copilot__message--assistant">
          <p>Call the urgent insurance lead first.</p>
          <dl className="copilot__lead">
            <div>
              <dt>Priority</dt>
              <dd>
                <span className="copilot__tag">Urgent</span>
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>Insurance</dd>
            </div>
            <div>
              <dt>Estimate</dt>
              <dd>Est. $18.4k</dd>
            </div>
            <div>
              <dt>Assigned to</dt>
              <dd>Jake</dd>
            </div>
          </dl>
        </div>
      </div>

      <figcaption className="copilot__caption">
        Sample Copilot conversation
      </figcaption>
    </figure>
  );
}
