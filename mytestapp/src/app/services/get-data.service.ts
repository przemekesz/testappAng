import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { BehaviorSubject, Observable, tap } from "rxjs";

export type CommentsData = {
    id: number,
    postId: number,
    name: string,
    email: string,
    text: string,
}

export type DataQuery = {
    page: number,
    pageSize: number,
    text?: string
}

export const initData = [{
    id: 0,
    postId: 0,
    name: '',
    email: '',
    text: '',
}]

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

    commentsData = new BehaviorSubject<CommentsData>(initData[0])

    getData(queryData: DataQuery): Observable<ServerData[]> {
        return this.http.get<ServerData[]>('https://jsonplaceholder.typicode.com/comments', {params: {q: queryData.text ?? '', _page: queryData.page, _limit: queryData.pageSize}}).pipe(
            tap((data) => console.log('tap data: ', data)),
        )
    }
}