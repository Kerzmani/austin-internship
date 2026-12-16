import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorImage from "../images/author_thumbnail.jpg";
import AuthorItems from "../components/author/AuthorItems";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);
  const handleFlow = () => {
    setAuthor((currentAuthor) => ({
      ...currentAuthor,
      followers: (Number(currentAuthor.followers) || 0) + (isFollowing ? -1 : 1),
    }));
    setIsFollowing((currentlyFollowing) => !currentlyFollowing);
  }


  useEffect(() => {
    let isMounted = true;

    async function fetchAuthorData() {
      try {
        setLoading(true);
        setError("");

        const { data } = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${authorId}`,
        );


        if (isMounted) {
          setAuthor(data);
          if (!data) {
            setError("Author not found");
          }
        }
      } catch (fetchError) {
        if (isMounted) {
          setAuthor(null);
          setError("Author not found");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchAuthorData();

    return () => {
      isMounted = false;
    };
  }, [authorId]);


  if (loading) {
    return <div className="text-center">Loading author...</div>;
  }

  if (error) {
    return <div className="text-center">Author not found.</div>;
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="d_profile de-flex">
                  <div className="de-flex-col">
                    <div className="profile_avatar">
                      <div className="profile_avatar_picture">
                        <img
                          className="lazy"
                          src={author.authorImage || AuthorImage}
                          alt={author.authorName}
                        />
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="profile_name">
                        <h4>
                          {author.authorName || `Author #${authorId}`}
                          <span className="profile_username">
                            @{author.tag}
                          </span>
                          <span id="wallet" className="profile_wallet">
                            Author ID: {author.authorId}
                          </span>
                          <button id="btn_copy" title="Copy Text">
                            Copy
                          </button>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="profile_follow de-flex">
                    <div className="de-flex-col">
                      <div className="profile_follower">
                        {author.followers} followers
                      </div>
                      <button
                        to="#"
                        className="btn-main"
                        onClick={handleFlow}
                      >
                        {isFollowing ? "Following" : "Follow"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems
                    items={author.nftCollection || []}
                    author={author}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
