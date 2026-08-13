import React, { Component } from "react";
import NewsItems from "./NewsItems";
import PropTypes from 'prop-types'
import Spinner from "./Spinner";

const sampleArticles = [
  {
    title: 'Breaking: Global markets open higher after strong tech gains',
    description: 'Investors are responding positively to a stronger-than-expected earnings outlook from leading technology companies across major markets.',
    author: 'Market Desk',
    urlToImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Market update',
    publishedAt: 'Just now',
    source: { name: 'Business' }
  },
  {
    title: 'New clean energy project brings jobs and investment to the region',
    description: 'Local leaders welcomed the launch of a large-scale renewable energy investment designed to cut emissions and grow the workforce.',
    author: 'Energy Desk',
    urlToImage: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Energy update',
    publishedAt: 'Today',
    source: { name: 'Environment' }
  },
  {
    title: 'Smartphone makers push AI features as the next big upgrade cycle',
    description: 'Manufacturers are moving quickly to market phones with more integrated AI tools, assistant features, and improved camera optimization.',
    author: 'Tech Editor',
    urlToImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Tech update',
    publishedAt: 'Today',
    source: { name: 'Technology' }
  },
  {
    title: 'City transit improvements aim to reduce travel times and congestion',
    description: 'Officials announced a new package of transit upgrades focused on daily commuter reliability and lower travel delays during rush hour.',
    author: 'City News',
    urlToImage: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Transit update',
    publishedAt: 'Today',
    source: { name: 'City' }
  },
  {
    title: 'Health researchers explore new ways to improve preventive care access',
    description: 'Doctors and researchers say better screening and community outreach could help reduce preventable diseases in underserved areas.',
    author: 'Health Desk',
    urlToImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Health update',
    publishedAt: 'This week',
    source: { name: 'Health' }
  },
  {
    title: 'Cultural festivals drive renewed tourism and local spending',
    description: 'Event organizers reported a strong turnout as cities renewed interest in tourism, arts programming, and community celebrations.',
    author: 'Culture Desk',
    urlToImage: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80',
    url: '#',
    content: 'Culture update',
    publishedAt: 'This week',
    source: { name: 'Culture' }
  }
];

export default class News extends Component {

  static defaultProps = {
      country:"in",
      language:"en",
      pageSize:6,
      category:"technology"
  }

  static propTypes ={
    pageSize:PropTypes.number.isRequired,
  }

  constructor(prop){
    super();
    this.state = {
      articles: [],
      loading: true,
      page: 0,
      totalResults: sampleArticles.length,
    };
  }

  componentDidMount(){
    this.setState({
      articles: sampleArticles.slice(0, this.props.pageSize),
      loading: false
    });
  }

  handleNext = () => {
    const nextPage = this.state.page + 1;
    const start = nextPage * this.props.pageSize;
    const end = start + this.props.pageSize;

    this.setState({
      page: nextPage,
      articles: sampleArticles.slice(start, end)
    });
  }

  handlePrev = () => {
    const prevPage = Math.max(this.state.page - 1, 0);
    const start = prevPage * this.props.pageSize;
    const end = start + this.props.pageSize;

    this.setState({
      page: prevPage,
      articles: sampleArticles.slice(start, end)
    });
  }

  render() {
    const articles = Array.isArray(this.state.articles) ? this.state.articles : [];

    return (
      <>
        <h1 className="text-center text-danger">Live News</h1>
        <div className="container">
           <div className="row"> 
            <div className="text-center">
              {this.state.loading && <Spinner />}
            </div>
             {articles.map((element, index)=>{
              const sourceName = element?.source?.name || 'Local';
              return (
                <div className="col-md-4" key={element.url || index} >
                  <NewsItems
                    title={element.title}
                    description={element.description}
                    author={element.author}
                    url={element.urlToImage}
                    LinkUrl={element.url}
                    content={element.content}
                    date={element.publishedAt}
                    category={element.category}
                    source={sourceName}
                  />
                </div>
              );
            })}
           </div>
          <br/>
            <div className="d-grid gap-2 d-md-flex justify-content-md-end">
              <button className="btn btn-danger me-md-2" type="button" onClick={this.handlePrev} disabled={this.state.page <= 0}>&laquo;Prev</button>
              <button className="btn btn-danger" type="button" onClick={this.handleNext} disabled={this.state.page >= Math.ceil(sampleArticles.length / this.props.pageSize) - 1}>Next &raquo;</button>
            </div>
            <br />
        </div>
      </>
    );
  }
}
