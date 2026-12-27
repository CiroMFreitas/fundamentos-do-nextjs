type UserListProps = {
    id: number;
    name: string;
};

async function fetchUsers(): Promise<UserListProps[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, name: "User 1" },
                { id: 2, name: "User 2" },
                { id: 3, name: "User 3" },
            ]);
        }, 5000);
    });
}

async function UserList() {
    const users = await fetchUsers();

    return (
        <div className="mt-20 text-white">
            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    );
}

export default function UserListPage() {
    return (
        <div className="min-h-[400px] flex flex-col items-center justify-center px-4">
            <p className="text-gray-100">Lista de usuários</p>

            <UserList />
        </div>
    );
}