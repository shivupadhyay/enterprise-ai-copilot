export interface RegisterPayload{
    name:string;
    email:string;
    password:string;
}

export interface RegisteredUser{
    id:number;
    name:string;
    email:string;
    role:string;
    created_at:Date;
}
export interface LoginPayload{
    email:string;
    password:string;
}
export interface LoginResponse{
    access_token:string;
    token_type:string;
    
}


// Register a new user
export async function registerUser(payload:RegisterPayload):Promise<RegisteredUser>{
    const response=await fetch('http://localhost:8000/api/users',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(payload)
    });
    const data=await response.json();
    if(!response.ok){
        throw new Error(data.detail || 'Failed to register user');
    }
    return data as RegisteredUser;
}

// Login an existing user
export async function loginUser(payload:LoginPayload):Promise<LoginResponse>{
    const response=await fetch('http://localhost:8000/api/auth/login',{
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(payload)
    });
    const data=await response.json();
    if(!response.ok){
        throw new Error(data.detail || 'Failed to login user');
    }
    return data as LoginResponse;
}

// Get authenticated user details
export async function getCurrentUser(token:string):Promise<RegisteredUser>{
    const response=await fetch('http://localhost:8000/api/auth/me',{
        method:'GET',
        headers:{
            'Authorization':`Bearer ${token}`
        }
    });
    const data=await response.json();
    if(!response.ok){
        throw new Error(data.detail || 'Failed to fetch user details');
    }
    return data as RegisteredUser;
}
