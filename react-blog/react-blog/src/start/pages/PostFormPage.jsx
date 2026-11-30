import { useParams } from "react-router";
import useContentStore from "../store/useContentStore";
import useMember from "../hooks/useMember";
import { parseId } from "../utils/validate";
import ArticleForm from "../components/ArticleForm";
import NotFoundPage from "./NotFoundPage";

/** /posts/new (작성) 와 /posts/:postId/edit (수정) */
export default function PostFormPage() {
  const { postId } = useParams();
  const editing = postId !== undefined;
  const id = editing ? parseId(postId) : null;
  const member = useMember();
  const post = useContentStore((s) => s.posts.find((p) => p.id === id));
  const addPost = useContentStore((s) => s.addPost);
  const updatePost = useContentStore((s) => s.updatePost);

  if (editing && !post) return <NotFoundPage message="수정할 수 있는 글이 없어요." />;
  if (editing && post.authorId !== member.id) return <p className="error">본인이 쓴 글만 수정할 수 있어요.</p>;

  function save(values) {
    if (editing) {
      updatePost(member.id, id, values);
      return `/posts/${id}`;
    }
    return `/posts/${addPost(member.id, values)}`;
  }

  return <ArticleForm key={postId ?? "new"} heading={editing ? "글 수정" : "글 쓰기"} initial={post} onSave={save} />;
}
