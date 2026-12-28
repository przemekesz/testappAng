import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommentsData, DataQuery, GetDataService, initData } from '../../services/get-data.service';

@Component({
  imports: [FormsModule],
  selector: 'app-table',
  styleUrl: './table.scss',
  templateUrl: './table.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Table implements OnInit {
  dataService = inject(GetDataService)
  cdr = inject(ChangeDetectorRef)
  comments: CommentsData[]  = initData;
  query: DataQuery = {
    page: 1,
    pageSize: 5,
    text: ''
  }
 textToFind: string = ''


  ngOnInit(): void {
    this.getDataWithQuery();
  }
  getDataWithQuery() {
    this.dataService.getData(this.query).subscribe((res) => {
          console.log('RES: ', res)
          if (res) {
            this.comments = res.map((data) => ({
              id: data.id,
              postId: data.postId,
              name: data.name,
              email: data.email,
              text: data.body,
            }))
            console.log('com: ', this.comments)
            // this.cdr.markForCheck();
             this.cdr.detectChanges();
          }
          
        });
  }

  onPrevClicked() {
    if (this.query.page <= 1) {
      return;
    }
    this.query = {
      ...this.query,
      page: this.query.page - 1, 
    }
    this.getDataWithQuery();
    console.log(this.query);
  }

  onNextClicked() {
    this.query = {
      ...this.query,
      page: this.query.page + 1, 
    }
    this.getDataWithQuery();
    console.log(this.query);
  }

  goToPage(ev: KeyboardEvent) {
    console.log(ev)
    const value = (ev.target as HTMLInputElement).value;
     this.query = {
      ...this.query,
      page: Number(value)
    } 
    this.getDataWithQuery();
     
  }
  onPerPageChange(ev: Event) {
    console.log(ev)
    const value = (ev.target as HTMLInputElement).value;
    this.query = {
      ...this.query,
      pageSize: Number(value)
     } 
     this.getDataWithQuery();
  }
  onFilterTextChange(ev: Event) {
    console.log(ev)
      const value = (ev.target as HTMLInputElement).value;
      // this.query = {
      //   ...this.query,
      //   page: 1,
      //   text: value
      // } 

      // this.getDataWithQuery();
  }
  searchText() {
    console.log('ngmodel: ', this.textToFind)
    this.query = {
        ...this.query,
        page: 1,
        text: this.textToFind
      } 
      this.getDataWithQuery();
  }
}
