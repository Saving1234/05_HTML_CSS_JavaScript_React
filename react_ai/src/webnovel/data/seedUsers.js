// 서버가 없을 때 쓰는 테스트용 더미 계정입니다. (실제 서비스 비밀번호가 아닙니다)
//
//   운영자  admin@webnovel.test  / Admin!2345
//   작가    writer@webnovel.test / Writer!2345
//
// 비밀번호는 평문 대신 SHA-256(salt + ':' + 비밀번호) 값만 저장합니다.
export const SEED_USERS = [
  {
    id: 'u-admin',
    email: 'admin@webnovel.test',
    nickname: '편집장',
    role: 'admin',
    writerType: 'pro',
    salt: 'seed-admin-7f3a',
    passwordHash: '41141345f23915892dcc7ae6d64c86dda409d776e3801ce06ef6eb8ef9ed5b1f',
    createdAt: '2026-01-02T09:00:00.000Z',
  },
  {
    id: 'u-writer',
    email: 'writer@webnovel.test',
    nickname: '새벽연재',
    role: 'user',
    writerType: 'aspiring',
    salt: 'seed-writer-2c9d',
    passwordHash: 'b648f0b900e705435320a204fb49a68382257959ce5a1786b8faab67a6152479',
    createdAt: '2026-03-14T09:00:00.000Z',
  },
]
