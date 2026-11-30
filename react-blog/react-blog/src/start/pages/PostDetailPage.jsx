import { useParams } from "react-router";
import { parseId } from "../utils/validate";
import RemotePost from "../components/RemotePost";
import LocalPost from "../components/LocalPost";
import NotFoundPage from "./NotFoundPage";

const LAST_REMOTE_ID = 100; // JSONPlaceholder 글 id 범위: 1–100. 그보다 크면 회원 글

export default function PostDetailPage() {
  const id = parseId(useParams().postId);

  if (id === null) return <NotFoundPage message="존재하지 않는 글이에요." />;
  return id > LAST_REMOTE_ID ? <LocalPost key={id} id={id} /> : <RemotePost id={id} />;
}
