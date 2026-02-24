import { useEffect, useState } from 'react'
import './StickyNote.css'
import HeadreArea from '../common/HeadreArea'
import ContentArea from '../common/ContentArea'

const StickyNote = () => {
  const [notes, setNotes] = useState([{
    index: -2,
    noteDetails: ""
  }])

  useEffect(() => {
    let getStorageData: any = []
    getStorageData = getLocalStorageData() || []
    if (getStorageData[0]?.noteDetails?.length) {
      setNotes(getStorageData)
    }
  }, [])

  const getLocalStorageData = () => { // Get Local Storage data
    let savedData: any;
    savedData = localStorage.getItem('StickyNote')
    let formattedData = JSON.parse(savedData)
    return formattedData
  }

  const setLocalStorageData = (data: any) => {
    localStorage.setItem('StickyNote', JSON.stringify(data))
  }

  const createNote = () => { // Create Note
    let newData = {
      index: notes.length + 1,
      noteDetails: ""
    }
    let structureData = [...notes, newData]
    setNotes(structureData)
    setLocalStorageData(structureData)
  }

  const deleteNote = (index: any) => { // Delete Note
    let deletedData: any
    if (notes?.length > 1) {
      deletedData = notes.filter(item => item?.index !== index)
      setNotes(deletedData)
      setLocalStorageData(deletedData)
    }
  }

  const editNote = (value: string, data: any) => {// Edit Note
    let editedData = notes.map(item => {
      if (item?.index == data?.index) {
        item.noteDetails = value
      }
      return item
    })
    setNotes(editedData)
    setLocalStorageData(editedData)
  }

  return (
    notes?.map((item) => {
      return <div key={item?.index} className='stickyNote-main'>
        <HeadreArea
          item={item}
          createNote={createNote}
          deleteNote={deleteNote}
        />
        <ContentArea
          item={item}
          editNote={editNote}
        />
      </div>
    })
  )
}

export default StickyNote