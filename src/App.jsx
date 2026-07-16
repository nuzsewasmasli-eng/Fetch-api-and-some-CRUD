import React, { useState, useEffect } from 'react';
import { apiService } from './services/api';

function App() {
  // States
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Form States
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  // 1. READ (GET)
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getAll();
      setPosts(data);
    } catch (err) {
      setError('Gagal mengambil data dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Form Validation
  const validateForm = () => {
    if (!title.trim() || !body.trim()) {
      setFormError('Semua kolom form wajib diisi!');
      return false;
    }
    setFormError('');
    return true;
  };

  // 2. CREATE & UPDATE (POST & PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (editingId) {
        await apiService.update(editingId, { title, body });
        setPosts(posts.map(post => post.id === editingId ? { ...post, title, body } : post));
        setEditingId(null);
      } else {
        const newData = await apiService.create({ title, body, userId: 1 });
        setPosts([{ ...newData, id: Date.now() }, ...posts]);
      }
      setTitle('');
      setBody('');
    } catch (err) {
      setError('Gagal memproses data.');
    } finally {
      setLoading(false);
    }
  };

  // 3. DELETE
  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;
    setLoading(true);
    try {
      await apiService.delete(id);
      setPosts(posts.filter(post => post.id !== id));
    } catch (err) {
      setError('Gagal menghapus data.');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  return (
    <div className="container">
      <h2>React CRUD dengan API</h2>
      <p style={{ color: '#64748b', marginTop: '-10px', marginBottom: '20px' }}>Integrasi Axios & Clean UI</p>

      {/* FORM VALIDASI */}
      <form onSubmit={handleSubmit}>
        <h3>{editingId ? '📝 Edit Post' : '➕ Tambah Post Baru'}</h3>
        {formError && <div className="error-msg">{formError}</div>}
        
        <div className="form-group">
          <label>Judul Artikel</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Masukkan judul..."
          />
        </div>
        
        <div className="form-group">
          <label>Isi Konten</label>
          <textarea 
            value={body} 
            onChange={(e) => setBody(e.target.value)} 
            placeholder="Tulis konten di sini..."
            rows="4"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {editingId ? 'Simpan Perubahan' : 'Tambah Data'}
        </button>
        {editingId && (
          <button 
            type="button" 
            onClick={() => { setEditingId(null); setTitle(''); setBody(''); }} 
            className="btn-secondary"
          >
            Batal
          </button>
        )}
      </form>

      {/* HANDLING LOADING & ERROR STATE */}
      {loading && <div className="loading-state">⏳ Sedang memproses ke API...</div>}
      {error && <div className="error-msg">⚠️ {error}</div>}

      {/* HANDLING EMPTY STATE */}
      {!loading && posts.length === 0 && (
        <div className="empty-state">
          📂 Belum ada data. Silakan tambah data baru di atas!
        </div>
      )}

      {/* LIST DATA */}
      <div style={{ marginTop: '24px' }}>
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
            <div className="action-buttons">
              <button onClick={() => handleEditClick(post)} className="btn-warning">Edit</button>
              <button onClick={() => handleDelete(post.id)} className="btn-danger">Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;