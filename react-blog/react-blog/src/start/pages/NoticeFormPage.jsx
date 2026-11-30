import { useParams } from "react-router";
import useContentStore from "../store/useContentStore";
import useMember from "../hooks/useMember";
import { parseId } from "../utils/validate";
import ArticleForm from "../components/ArticleForm";
import NotFoundPage from "./NotFoundPage";

/** /notices/new (작성) 와 /notices/:noticeId/edit (수정) */
export default function NoticeFormPage() {
  const { noticeId } = useParams();
  const editing = noticeId !== undefined;
  const id = editing ? parseId(noticeId) : null;
  const member = useMember();
  const notice = useContentStore((s) => s.notices.find((n) => n.id === id));
  const addNotice = useContentStore((s) => s.addNotice);
  const updateNotice = useContentStore((s) => s.updateNotice);

  if (editing && !notice) return <NotFoundPage message="수정할 수 있는 공지가 없어요." />;
  if (editing && notice.authorId !== member.id) return <p className="error">본인이 쓴 공지만 수정할 수 있어요.</p>;

  function save(values) {
    if (editing) {
      updateNotice(member.id, id, values);
      return `/notices/${id}`;
    }
    return `/notices/${addNotice(member.id, values)}`;
  }

  return (
    <ArticleForm key={noticeId ?? "new"} heading={editing ? "공지 수정" : "공지 작성"} initial={notice} onSave={save} />
  );
}
