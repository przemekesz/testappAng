import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommentsData, DataQuery, GetDataService, initData, initQuery, ServerData } from '../../services/get-data.service';
import { BehaviorSubject, map, of, switchMap, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [FormsModule, AsyncPipe],
  selector: 'app-table',
  styleUrl: './table.scss',
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Table implements OnInit {
  dataService = inject(GetDataService)
  cdr = inject(ChangeDetectorRef)
  
  query = new BehaviorSubject<DataQuery>(initQuery) 
 textToFind: string = ''
//  comments: CommentsData[]  = initData;
 comments$ = new BehaviorSubject<CommentsData>(initData)

  ngOnInit(): void {
    // this.getDataWithQuery();
  }

  commentsObs$ = this.query.pipe(
    switchMap((query) => {
      return this.dataService.getData(query).pipe(
        tap((data) => {console.log('tap: ', data)})
      ) ;
    })
  )

  onPrevClicked() {
     const currentQuery = this.query.value;

      if (currentQuery.page <= 1) {
        return;
      }
      this.query.next({
        ...currentQuery,
        page: currentQuery.page - 1, 
      }) 
    console.log(this.query);
  }

  onNextClicked() {
    const currentQuery = this.query.value;
    this.query.next({
        ...currentQuery,
        page: currentQuery.page + 1, 
      }) 
    console.log(this.query);
  }

  goToPage(ev: KeyboardEvent) {
    console.log(ev)
    const value = (ev.target as HTMLInputElement).value;
     this.query.next({
      ...this.query.value,
      page: Number(value)
     })  
  }
  onPerPageChange(ev: Event) {
    console.log(ev)
    const value = (ev.target as HTMLInputElement).value;
    this.query.next({
      ...this.query.value,
      pageSize: Number(value)
     }) 
  }
  onFilterTextChange(ev: Event) {
    console.log(ev)
      const value = (ev.target as HTMLInputElement).value;
      this.query.next({
        ...this.query.value,
        page: 1,
        text: value
      }) 
  }
  searchText() {
    console.log('ngmodel: ', this.textToFind)
    this.query.next({
        ...this.query.value,
        page: 1,
        text: this.textToFind
      }) 
  }
}
