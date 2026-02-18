import { Component, OnInit } from '@angular/core';
import { IMovie } from 'src/app/model/data';
import { MovieService } from 'src/app/services/movie.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss']
})
export class MovieComponent implements OnInit {


  constructor(private _movie: MovieService,
    private _snackBar: SnackBarService
  ) { }

  movieArr: IMovie[] = []

  ngOnInit(): void {
    this.fetchAll()
  }

  fetchAll() {
    this._movie.fetchAll().subscribe(res => {
      this.movieArr = res
      console.log(res);
      
      // this._snackBar.snackBar(`Post Fetched SuccessFully`)
    })
  }
}
