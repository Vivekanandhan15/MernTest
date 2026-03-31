import React from 'react';

function NoteList({ notes }) {
    return (
        <div>
            <h3>All Notes</h3>

            {notes.length === 0 ? (
                <p>No notes yet</p>
            ) : (
                notes.map((note) => (
                    <div key={note._id}>
                        <h4>{note.title}</h4>
                        <p>{note.content}</p>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default NoteList;