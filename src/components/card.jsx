import { Bookmark } from "lucide-react"
const Card = (props) => {
    return (
        <div className="card">
          <div className="top">
              <img src={props.src} alt="logo" />
              <button>save<Bookmark size={10} /></button>
          </div>
          <div className="middle">
                <h3 className="company">{props.company}<span> 5 days ago</span></h3>
              <h2 className="post">{props.post}</h2>
              <div className="tag">
                  <h4>{props.tags[0]}</h4>
                  <h4>{props.tags[1]}</h4>
              </div>
          </div>
          <div className="bottom">
              <div className="pricing">
                  <h2>{props.income}</h2>
                  <p>{props.location}</p>
              </div>
              <button className="applyBtn">Apply Now</button>
          </div>
    </div>
  )
}

export default Card
