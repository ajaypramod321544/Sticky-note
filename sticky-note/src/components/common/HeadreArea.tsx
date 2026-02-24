const HeadreArea = (props: any) => {
    return (
        <div className='note-header'>
            <div className='header-fst'>Sticky Note</div>
            <div className='allign-sec'>|</div>
            <div className='header-sec allign-sec'
                onClick={() => props.createNote()}>
                +
            </div>
            <div className='allign-sec'>|</div>
            <div className='header-cls'
                onClick={() => props.deleteNote(props.item?.index)}>
                Close
            </div>
        </div>
    )
}

export default HeadreArea