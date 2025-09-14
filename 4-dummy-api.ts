enum UserFields {
    ID = "id",
    FIRST_NAME = "firstName",
    LAST_NAME = "lastName",
    EMAIL = "email"
}

interface User {
    id: number
    firstName: string
    lastName: string
    email: string
}

interface UsersResponse {
    users: User[]
    total: number
    skip: number
    limit: number
}

async function getUsers(): Promise<void> {
    try {
        const res = await fetch('https://dummyjson.com/users')
        if (!res.ok) {
            throw new Error('не ок')
        }
        const data: UsersResponse = await res.json()

        data.users.forEach(user => {
            console.log({
                [UserFields.ID]: user.id,
                [UserFields.FIRST_NAME]: user.firstName,
                [UserFields.LAST_NAME]: user.lastName,
                [UserFields.EMAIL]: user.email,
            })
        })
    } catch(e) {
        console.error("Ошибка при загрузке пользователей:", e)
    }
}

getUsers()