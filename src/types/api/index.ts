

export interface APIResponse<T>{
    sucess:boolean,
    data:T,
    error?:string,
    message?:string,
    timestamp:Date,
    status:number
}
export interface Page<T>{
    data:T[],
    next:number|null,
    prev:number|null
}
export interface PaginatedData<T>{
    
    page:Page<T>,
    totalResults:number,
    currentPage:number
}