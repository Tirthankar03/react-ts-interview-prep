import { useEffect, useState } from "react"

type TItem = {
    avatar_url: string;
    login: string;
}

type ApiResponse = {
    incomplete_results: boolean;
    total_count: number;
    items: TItem[]

}
const Debounce = () => {

    const [input, SetInput] = useState("")
    const [users, SetUsers] = useState<string[]>([])



    const fetchUsers = async () => {
        const response = await fetch(`https://api.github.com/search/users?q=${input}`)


        const result: ApiResponse = await response.json()

        console.log("raw result>>>", result)

        const filteredResult = result.items.reduce<string[]>((acc, item) => {
            acc.push(item.login)
            return acc;
        }, [])

        console.log("filteredResult>>>", filteredResult)



        SetUsers(filteredResult)

        return result
        
    }

    useEffect(() => {
        const handler = setTimeout(() => {
            const result  =  fetchUsers();
            console.log("result>>>>", result)
        }, 5000);

        return () => clearTimeout(handler)
    }, [input])

    console.log("users>>>", users)
    
  return (
  <div>
    <input type="text" onChange={(e) => SetInput(e.target.value)} value={input}/>
    Debounce: {input}
    <div>
        Users:
    </div>
    <div>
        {users.map((user) => {
            return (
                <p>user: {user}</p>
            )
        }).slice(0,10)}
    </div>
  </div>
)
}

export default Debounce