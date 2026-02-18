import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IMovie } from 'src/app/model/data';
import { MovieService } from 'src/app/services/movie.service';
import { SnackBarService } from 'src/app/services/snack-bar.service';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {
  movieForm!: FormGroup;
  isInEdit: boolean = false;
  movieId!: string;
  constructor(private fb: FormBuilder,
    private _movie: MovieService,
    private _router: Router,
    private _routes: ActivatedRoute,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
  }

  createForm() {
    this.movieForm = this.fb.group({
      title: ['', Validators.required],
      body: ['', Validators.required],
      imageurl: ['', [Validators.required]]
    });
  }

  patchData() {
    this.movieId = this._routes.snapshot.paramMap.get('movieId')!;
    if (this.movieId) {
      this.isInEdit = true;
      this._movie.fetchById(this.movieId).subscribe(data => {
        this.movieForm.patchValue({
          title: data.title,
          body: data.body
        });
      });
    }
  }

  onSubmit() {
    if (this.movieForm.valid) {
      const createObj: IMovie = this.movieForm.value;
      this._movie.onAdd(createObj).subscribe(() => {
        this._router.navigate(['/']);
        this._snackBar.snackBar(`movie Added SuccessFully`)
      });
    }
  }

  onPostUpdate() {
    if (this.movieForm.valid) {
      const updatedObj: IMovie = {
        ...this.movieForm.value,
        movieId: this.movieId
      };
      this._movie.onUpdate(updatedObj).subscribe(() => {
        this._router.navigate(['/']);
        this._snackBar.snackBar(`Movie Updated SuccessFully`)
      });
    }
  }
}
