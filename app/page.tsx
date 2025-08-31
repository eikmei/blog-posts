'use client';

import { useState } from 'react';
import {
  PlusCircle,
  MessageSquare,
  Edit2,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export default function BlogApp() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showNewPost, setShowNewPost] = useState(false);
  const [editingPost, setEditingPost] = useState<number | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.content && formData.author) {
      if (editingPost) {
        setPosts(
          posts.map((post) =>
            post.id === editingPost
              ? {
                  ...post,
                  title: formData.title,
                  content: formData.content,
                  author: formData.author,
                }
              : post
          )
        );
        setEditingPost(null);
      } else {
        const newPost: BlogPost = {
          id: Date.now(),
          title: formData.title,
          content: formData.content,
          author: formData.author,
          createdAt: new Date().toLocaleDateString(),
        };
        setPosts([newPost, ...posts]);
      }
      setFormData({ title: '', content: '', author: '' });
      setShowNewPost(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post.id);
    setFormData({
      title: post.title,
      content: post.content,
      author: post.author,
    });
    setShowNewPost(!showNewPost);
  };

  const confirmDelete = (id: number) => {
    setDeleteConfirm(id);
  };

  const handleDelete = (id: number) => {
    setPosts(posts.filter((post) => post.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto p-6 max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Blog Posts</h2>
            <Button
              onClick={() => setShowNewPost(!showNewPost)}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>

          {(showNewPost || editingPost) && (
            <Card className="mb-6 border-green-200">
              <CardHeader className="bg-green-50">
                <CardTitle className="text-lg text-green-800">
                  {editingPost ? 'Edit Post' : 'Create New Post'}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      id="new-title"
                      placeholder="New Title"
                      value={formData.title}
                      onChange={(e) =>
                        handleInputChange('title', e.target.value)
                      }
                      className="w-full"
                    />
                  </div>

                  <div>
                    <Textarea
                      id="new-content"
                      placeholder="Content"
                      value={formData.content}
                      onChange={(e) =>
                        handleInputChange('content', e.target.value)
                      }
                      className="w-full h-20"
                    />
                  </div>

                  <div>
                    <Input
                      id="new-author"
                      placeholder="Author"
                      value={formData.author}
                      onChange={(e) =>
                        handleInputChange('author', e.target.value)
                      }
                      className="w-full"
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setShowNewPost(false);
                        setEditingPost(null);
                        setFormData({ title: '', content: '', author: '' });
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      {editingPost ? 'Update' : 'Save'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {posts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="text-lg text-gray-600">No blog posts yet</p>
              <p className="text-sm">
                Click &quot;New Post&quot; to create your first blog post!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <Card key={post.id} className="hover:shadow-xs border-gray-200">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="flex justify-between">
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">
                          {post.title}
                        </h3>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500">
                            {post.createdAt}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                            onClick={() => handleEdit(post)}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-gray-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => confirmDelete(post.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-sm text-gray-600">
                          Created by:{' '}
                          <span className="font-medium">{post.author}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-gray-700">
                      <p className="whitespace-pre-wrap">{post.content}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {deleteConfirm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <Card className="w-full max-w-md">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold">
                        Are you sure you want to delete this post?
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 mb-6">
                    Post will be permanently deleted. This action cannot be
                    undone.
                  </p>
                  <div className="flex justify-end space-x-3">
                    <Button
                      variant="outline"
                      onClick={() => setDeleteConfirm(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      onClick={() => handleDelete(deleteConfirm)}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
