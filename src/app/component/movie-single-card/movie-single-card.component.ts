import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { IMovie } from 'src/app/model/data';
import { MovieService } from 'src/app/services/movie.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-movie-single-card',
  templateUrl: './movie-single-card.component.html',
  styleUrls: ['./movie-single-card.component.scss']
})
export class MovieSingleCardComponent implements OnInit {


  movieId!: string;
  movieObj!: IMovie;

  constructor(
    private _routes: ActivatedRoute,
    private _post: MovieService,
    private _matDialog: MatDialog,
    private _router: Router,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.getPost();
  }

  getPost() {
    this.movieId = this._routes.snapshot.params['movieId'];
    if (this.movieId) {
      this._post.fetchById(this.movieId).subscribe({
        next: (data) => {
          this.movieObj = data;
        },
        error: (err) => {
          console.log('Fetch failed', err);
        }
      });
    }
  }

  onRemove() {
    const config = new MatDialogConfig();
    config.data = `Are You Sure You Want To Delete With Id ${this.movieId}`;
    config.width = '400px';
    config.disableClose = true;
    const dialogRef = this._matDialog.open(ConfirmComponent, config);
    dialogRef.afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._post.onRemove(this.movieId).subscribe({
          next: () => {
            this._router.navigate(['/post']);
            this._snackBar.snackBar(`Movie Removed SuccessFully`)
          },
          error: (err) => {
            console.log('Delete failed', err);
          }
        });
      }
    });
  }

}
