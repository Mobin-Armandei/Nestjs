import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBlogDto } from './dto/create-blog.dto';

@Injectable()
export class BlogService {
  private blogs = [
    { id: 1, title: 'Nest js 1', content: 'Nest js Content 1' },
    { id: 2, title: 'Nest js 2', content: 'Nest js Content 2' },
    { id: 3, title: 'Nest js 3', content: 'Nest js Content 3' },
    { id: 4, title: 'Nest js 4', content: 'Nest js Content 4' },
  ];

  findAll() {
    return this.blogs;
  }

  findOne(id: string) {
    const blog = this.blogs.find((item) => item.id.toString() === id);
    if (blog) {
      return blog;
    } else {
      throw new NotFoundException();
    }
  }

  create(body: CreateBlogDto) {
    const id = Math.random();
    const newBlog = { ...body, id };
    this.blogs.push(newBlog);
    return newBlog;
  }

  update(id: string, body: CreateBlogDto) {
    const blog = this.findOne(id);
    blog.title = body.title;
    blog.content = body.content;
  }

  delete(id: string) {
    const blog = this.findOne(id);
    const newBlogs = this.blogs.filter((item) => item.id !== blog.id);
    this.blogs = newBlogs;
  }
}
