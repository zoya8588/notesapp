import React, { useState, useEffect } from 'react'

const App = () => {

  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [pages, setPages] = useState([[]])
  const [editId, setEditId] = useState(null)

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notesPages"))
    if (saved && saved.length) {
      setPages(saved)
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notesPages", JSON.stringify(pages))
  }, [pages])

  const addNote = (e) => {
    e.preventDefault()

    // mandatory fields
    if (!title.trim() || !desc.trim()) {
      alert("Can't Fetch an Empty Note")
      return
    }

    //  EDIT MODE

    if (editId) {
      const updatedPages = pages.map(page =>
        page.map(note =>
          note.id === editId ? { ...note, title, desc } : note
        )
      )
      setPages(updatedPages)
      setEditId(null)
    } else {
      const newNote = { id: Date.now(), title, desc }

      const updatedPages = [...pages]

      // auto new page after 1 notes
      if (updatedPages[updatedPages.length - 1].length >= 1) {
        updatedPages.push([newNote])
      } else {
        updatedPages[updatedPages.length - 1].push(newNote)
      }

      setPages(updatedPages)
    }

    setTitle("")
    setDesc("")
  }

  const deleteNote = (pageIndex, noteId) => {
    const updatedPages = [...pages]
    updatedPages[pageIndex] = updatedPages[pageIndex].filter(
      note => note.id !== noteId
    )

    // remove empty page automatically

    const cleanedPages = updatedPages.filter(page => page.length > 0)

    setPages(cleanedPages.length ? cleanedPages : [[]])
  }

  const editNote = (note) => {
    setTitle(note.title)
    setDesc(note.desc)
    setEditId(note.id)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-black via-gray to-black text-white p-10'>

      <h1 className='text-4xl font-bold mb-8 text-center'>
        Your Notes :)
      </h1>

      {/* FORM */}
      <form 
        onSubmit={addNote} 
        className='flex flex-wrap justify-center gap-5 mb-10 bg-lightblue/5 backdrop-blur-md p-6 rounded-2xl'
      >
        <input 
          type="text"
          placeholder='Heading of Your Note...'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='px-4 py-2 bg-black/40 border border-gray-600 rounded-xl outline-none font-semibold'
        />

        <input 
          type="text"
          placeholder='Details of Your Note...'
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className='px-4 py-2 bg-black/40 border border-gray-600 rounded-xl font-semibold'
        />

        <button className='bg-blue-400 text-black px-5 py-2 rounded-xl font-semibold'>
          {editId ? "Update Note" : "Add Note"}
        </button>
      </form>

      {/* NOTES */}

      <div className='flex flex-wrap justify-center gap-10'>

        {pages.map((page, pageIndex) => (
          <div 
            key={pageIndex} 
            className="relative rounded-xl
             overflow-hidden shadow-xl"
          >

            <img 
              src="https://gallery.yopriceville.com/downloadfullsize/send/14426"
              className="h-85 w-70 object-cover"
            />

            {page.map((note, i) => (
              <div
                key={note.id}
                className="absolute text-black w-44 px-2 text-l"
                style={{
                  top: `${70 + i * 38}px`,
                  left: "40px"
                }}
              >

                {/* Buttons on top */ }


                <div className="flex gap-20 mb-3">
                  <button
                    onClick={() => editNote(note)}
                    className="text-blue-400 text-s font-semibold px-2 py-1"
                  >
                    edit
                  </button>

                  <button
                    onClick={() => deleteNote(pageIndex, note.id)}
                    className="text-red-400 text-s font-semibold"
                  >
                    delete
                  </button>
                </div>

                <p className="text-lg font-bold leading-tight">
                  {note.title}
                </p>

                <p className="text-sm leading-tight">
                  {note.desc}
                </p>

              </div>
            ))}

          </div>
        ))}

      </div>

    </div>
  )
}

export default App