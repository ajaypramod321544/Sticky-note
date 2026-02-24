const ContentArea = (props: any) => {
    return (
        <div className='note-content'>
            <textarea
                className='text-area'
                key={`${props.item.index}txt`}
                placeholder='Type text here ...'
                onChange={(e) => props.editNote(e.target.value, props.item)}
            >
                {props.item?.noteDetails}
            </textarea>
        </div>
    )
}

export default ContentArea