import useMember from "../hooks/useMember";
import ProfileForm from "../components/ProfileForm";
import PasswordForm from "../components/PasswordForm";
import WithdrawForm from "../components/WithdrawForm";

export default function ProfilePage() {
  const member = useMember();

  return (
    <>
      <h1 className="page-title">내 정보</h1>
      <ProfileForm key={member.id} member={member} />
      <PasswordForm />
      <WithdrawForm />
    </>
  );
}
