import { Component } from '@angular/core';

import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PostService } from '../../services/post';
import { Post } from '../../models/post';

@Component({
  selector: 'app-new',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {
   form = new FormGroup({
    title: new FormControl('',{nonNullable:true}),
    channel: new FormControl('',{nonNullable: true}),
    rating: new FormControl('',{nonNullable: true})
  })
  postId: any;

  constructor(
    private route: ActivatedRoute,
    private postService: PostService,
    private router: Router
  ) {}

  save() {
    const payload: Post = {
      title: this.form.controls.title.value,
      channel: this.form.controls.channel.value,
      rating: 0,
    };
     this.postService.create(payload).subscribe({
      next: (created) => this.router.navigate(['/posts', created.rating ?? 1]),
      error: (e) => console.error('Error creando:', e),
    });
  }

}
