import React, { useState } from 'react';

function NoteForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = () => {
        if (!title || !content) {
            alert("Enter all fields");
            return;
        }
        onAdd(title, content);
        setTitle('');
        setContent('');
    };

    return (
        <div>
            <h3>Add Note</h3>

            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <br /><br />
            <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <br /><br />
            <button onClick={handleSubmit}>Add Note</button>
        </div>
    );
}

export default NoteForm;