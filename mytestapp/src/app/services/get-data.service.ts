import { HttpClient } from "@angular/common/http";
import { inject, Service, signal } from "@angular/core";
import { BehaviorSubject, finalize, map, Observable, tap } from "rxjs";



export type DataQuery = {
    page: number,
    pageSize: number,
    text?: string
}

export const initQuery = {
    page: 1,
    pageSize: 5,
    text: ''
}

export const initData: CommentsData = {
    items: [{
        id: 0,
        postId: 0,
        name: '',
        email: '',
        text: '',
    }],
    totalItems: 0
}

export interface CommentsData {
    items: CommentsItems[];
    totalItems: number;
}

export interface CommentsItems {
    id: number;
    postId: number;
    name: string;
    email: string;
    text: string;
}

export interface ServerData {
    postId: number;
    id: number;
    name: string;
    email: string;
    body: string;
}

@Service()
export class GetDataService {
    http = inject(HttpClient);
    loadingData = signal<boolean>(false);


    getData(queryData: DataQuery): Observable<CommentsData> {
        this.loadingData.set(true);
        return this.http.get<ServerData[]>('https://jsonplaceholder.typicode.com/comments', {params: {q: queryData.text ?? '', _page: queryData.page, _limit: queryData.pageSize}})
        .pipe(
            map((res) => 
            ({
                items: res.map((el) => ({
                    id: el.id,
                    postId: el.postId,
                    name: el.name,
                    email: el.email,
                    text: el.body,
                })),
                totalItems: res.length ?? 0    
            })),
            tap((data) => console.log('tap data: ', data)),
            finalize(() => this.loadingData.set(false)),
            
        )
    }
}