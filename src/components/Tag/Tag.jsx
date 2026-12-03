import './Tag.scss'

function Tag({ tags }) {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <p className="tags_tag" key={tag}>{tag} </p>
      ))}
    </div>
  )
}

export default Tag