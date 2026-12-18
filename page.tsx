"use client";

import { useState } from "react";
import { Heart, CheckCircle2, Sparkles } from "lucide-react";

const questions = [
  {
    id: 1,
    title: "Какой у тебя любимый цвет?",
    type: "single",
    options: [
      "Белый",
      "Красный",
      "Фиолетовый",
      "Зеленый"
    ],
    custom: true
  },
  {
    id: 2,
    title: "Как ты предпочитаешь проводить свободное время?",
    type: "multiple",
    options: [
      "Гулять",
      "Смотреть фильмы",
      "Кушать",
      "Оставаться дома",
      "Залипать в ТТ или Ютуб"
    ],
    custom: true
  },
  {
    id: 3,
    title: "О чём ты мечтаешь?",
    type: "text"
  },
  {
    id: 4,
    title: "Что бы ты хотел изменить в нашем общении?",
    type: "text"
  },
  {
    id: 5,
    title: "О чем тебе хочется поговорить но ты об этом молчишь?",
    type: "text"
  }
];

export default function Home() {
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [custom, setCustom] = useState<Record<number, string>>({});
  const [sent, setSent] = useState(false);

  function choose(id: number, option: string, multiple: boolean) {
    setAnswers(prev => {
      if (!multiple) return { ...prev, [id]: option };

      const current = (prev[id] as string[]) || [];

      return {
        ...prev,
        [id]: current.includes(option)
          ? current.filter(x => x !== option)
          : [...current, option]
      };
    });
  }

  function isAnswered(id: number) {
    const value = answers[id];

    return (
      (typeof value === "string" && value.trim().length > 0) ||
      (Array.isArray(value) && value.length > 0) ||
      Boolean(custom[id]?.trim())
    );
  }

  const completed = questions.filter(q => isAnswered(q.id)).length;

  return (
    <main className="page">
      <section className="survey-card">

        <div className="brand">
          <Heart size={23} />
          <span>Только между нами</span>
          <Heart size={23} />
        </div>

        <div className="hero">
          <div className="decoration">
            <Sparkles size={20} />
          </div>

          <h1>Немного вопросов для тебя...</h1>

          <p>
            Мне хочется узнать тебя ещё лучше.
            Отвечай искренне. Здесь нет правильных
            или неправильных ответов.
          </p>

          <div className="heart-divider">♡ ♡ ♡</div>
        </div>

        <div className="progress-info">
          <span>Твой прогресс</span>
          <span>{completed} из {questions.length}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${completed / questions.length * 100}%`
            }}
          />
        </div>

        {questions.map((q, index) => (
          <article className="question-card" key={q.id}>
            <span className="question-number">
              ВОПРОС {index + 1}
            </span>

            <h2>{q.title}</h2>

            {q.type === "text" ? (
              <textarea
                value={(answers[q.id] as string) || ""}
                onChange={e =>
                  setAnswers(prev => ({
                    ...prev,
                    [q.id]: e.target.value
                  }))
                }
                placeholder="Напиши всё, что чувствуешь..."
              />
            ) : (
              <div className="options">
                {q.options.map(option => {
                  const value = answers[q.id];

                  const active = q.type === "single"
                    ? value === option
                    : Array.isArray(value) && value.includes(option);

                  return (
                    <button
                      type="button"
                      key={option}
                      className={`option ${active ? "selected" : ""}`}
                      onClick={() =>
                        choose(q.id, option, q.type === "multiple")
                      }
                    >
                      {active
                        ? <CheckCircle2 size={19} />
                        : <span className="empty-heart">♡</span>}

                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {q.custom && (
              <textarea
                className="custom-answer"
                value={custom[q.id] || ""}
                onChange={e =>
                  setCustom(prev => ({
                    ...prev,
                    [q.id]: e.target.value
                  }))
                }
                placeholder="Или напиши свой вариант ответа..."
              />
            )}
          </article>
        ))}

        <div className="ending">
          <Heart size={25} />
          <p>Спасибо</p>
        </div>

        <button
          className="submit-button"
          onClick={() => setSent(true)}
        >
          Отправить ответы 
        </button>

        {sent && (
          <div className="success-message">
            Спасибо за искренность!
          </div>
        )}

        <p className="privacy">
          Эта анкета создана только для тебя.
        </p>

      </section>
    </main>
  );
}