import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import Field from "./Field";
import LeaveGuard from "./LeaveGuard";
import { validateArticle } from "../utils/form";

const BLANK = { title: "", body: "" };

/**
 * 게시글 · 공지 작성/수정 폼.
 * onSave({ title, body })는 저장 후 이동할 경로를 돌려준다.
 */
export default function ArticleForm({ heading, initial = BLANK, onSave }) {
  const navigate = useNavigate();
  const [start] = useState({ title: initial.title, body: initial.body });
  const [values, setValues] = useState(start);
  const [submitted, setSubmitted] = useState(false);
  const [savedPath, setSavedPath] = useState(null);

  const errors = validateArticle(values);
  const dirty = values.title !== start.title || values.body !== start.body;
  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    setSavedPath(onSave(values));
  }

  // 저장했으면 폼(이탈 경고 포함)을 내리고 이동한다.
  if (savedPath) return <Navigate to={savedPath} replace />;

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1 className="page-title">{heading}</h1>
      <LeaveGuard when={dirty} />
      <Field label={`제목 (${values.title.length}/100)`} error={submitted ? errors.title : undefined}>
        <input className="input" value={values.title} onChange={set("title")} maxLength={100} />
      </Field>
      <Field label={`본문 (${values.body.length}/2000)`} error={submitted ? errors.body : undefined}>
        <textarea className="textarea" value={values.body} onChange={set("body")} maxLength={2000} />
      </Field>
      <div className="actions">
        <button type="submit" className="btn primary">저장</button>
        <button type="button" className="btn" onClick={() => navigate(-1)}>취소</button>
      </div>
    </form>
  );
}
