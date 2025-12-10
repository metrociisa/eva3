import api from './api';

export type Location = { latitude: number; longitude: number };

export type TodoCreate = {
  title: string;
  imageUri?: string;
  location?: Location;
};

export async function listTodos() {
  const resp = await api.get('/todos');
  return resp.data;
}

export async function createTodo({ title, imageUri, location }: TodoCreate) {
  const form = new FormData();
  form.append('title', title);

  if (imageUri) {
    const fileName = imageUri.split('/').pop() || 'photo.jpg';
    const match = /\.([0-9a-zA-Z]+)$/.exec(fileName);
    const type = match ? `image/${match[1]}` : 'image/jpeg';
    // @ts-ignore
    form.append('image', { uri: imageUri, name: fileName, type });
  }

  if (location) {
    form.append('location', JSON.stringify(location));
  }

  const resp = await api.post('/todos', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return resp.data;
}

export async function updateTodoStatus(id: string, completed: boolean) {
  const resp = await api.patch(`/todos/${id}`, { completed });
  return resp.data;
}

export async function deleteTodo(id: string) {
  const resp = await api.delete(`/todos/${id}`);
  return resp.data;
}
