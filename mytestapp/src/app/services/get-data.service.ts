import { HttpClient } from "@angular/common/http";
import { inject, Service, signal } from "@angular/core";
import { BehaviorSubject, catchError, finalize, map, Observable, of, tap } from "rxjs";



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
        return this.http.get<ServerData[]>('https://jsonplaceholder.typicode.com/comments', {params: {q: queryData.text ?? '', _page: queryData.page, _limit: queryData.pageSize}, observe: 'response' as const})
        .pipe(
            tap((data) => console.log('tap1 data: ', data)),
            map((res) => {
                const items = res.body ?? [];
                const totalCount = res.headers.get('X-Total-Count');
                return {
                    items: items.map((el) => ({
                        id: el.id,
                        postId: el.postId,
                        name: el.name,
                        email: el.email,
                        text: el.body,
                    })),
                    totalItems: totalCount ? +totalCount : 0
                }
            }),
            tap((data) => console.log('tap data: ', data)),
            catchError((err) => of(err)),
            finalize(() => this.loadingData.set(false)),
        )
    }
}