import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommentsData, DataQuery, GetDataService, initData, initQuery, ServerData } from '../../services/get-data.service';
import { BehaviorSubject, debounce, debounceTime, map, of, switchMap, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [FormsModule, AsyncPipe, ReactiveFormsModule],
  selector: 'app-table',
  styleUrl: './table.scss',
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Table implements OnInit {
  dataService = inject(GetDataService)
  cdr = inject(ChangeDetectorRef)
  private destroyRef = inject(DestroyRef);
  query = new BehaviorSubject<DataQuery>(initQuery) 
 textToFind: string = ''
 comments$ = new BehaviorSubject<CommentsData>(initData)

 
  myForm = new FormGroup({
    filteredText: new FormControl<string>(''),
  });
  
  commentsObs$ = this.query.pipe(
    switchMap((query) => {
      return this.dataService.getData(query).pipe(
        tap((data) => {console.log('tap: ', data)})
      ) ;
    })
  )

  ngOnInit() {
    this.onFilterTextChange();
  }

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
  onFilterTextChange() {
      this.myForm.controls.filteredText.valueChanges
      .pipe(
        debounceTime(300),
        takeUntilDestroyed(this.destroyRef)
      ).subscribe((val) => {
          console.log(val)
            this.query.next({
              ...this.query.value,
              page: 1,
              text: val ?? ''
            })
      })
  }
  searchTextSubmit() {
    console.log('ngmodel: ', this.textToFind)
    const filterText = this.myForm.get('filteredText')?.value;
    // const filterText2 = this.myForm.controls.filteredText.value;
    this.query.next({
        ...this.query.value,
        page: 1,
        text: filterText ?? ''
      }) 
  }
}
