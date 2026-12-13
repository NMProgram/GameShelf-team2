
type MemberRequest = {
    name: string,
    email: string,
    password: string
};


type LoginRequest = {
    email: string,
    password: string
};

export async function addMember(member: MemberRequest)
{
    const response = await fetch("http://localhost:5048/api/members", {method: "POST", headers: {"Content-Type": "application/json"}, 
        body: JSON.stringify(member)})
    if (!response.ok) 
    {
        throw new Error("Registration failed"); 
    }
    return await response.text();

}

export async function loginMember(member: LoginRequest)
{
    const response = await fetch("http://localhost:5048/api/members/login", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(member)});
        
        if(response.status === 401){
            throw new Error("Incorrect username or password");
            return;
        }

        if(!response.ok) {
            throw new Error("Something went wrong");
            return;
        }
}