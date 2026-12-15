import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorImage from "../images/author_thumbnail.jpg";
import AuthorItems from "../components/author/AuthorItems";
import Skeleton from "../components/UI/Skeleton";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFollowing, setIsFollowing] = useState(false);
  const handleFollow = () => {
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
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <div id="top"></div>

          <section
            id="profile_banner"
            aria-label="section"
            className="text-light"
          >
            <Skeleton
              width="100%"
              height="360px"
              borderRadius="0"
              style={{ display: "block" }}
            />
          </section>

          <section aria-label="section">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <Skeleton
                          width="150px"
                          height="150px"
                          borderRadius="50%"
                        />
                        <div className="profile_name">
                          <div>
                            <Skeleton
                              width="200px"
                              height="24px"
                              borderRadius="4px"
                            />
                            <div style={{ marginTop: "8px" }}>
                              <Skeleton
                                width="120px"
                                height="16px"
                                borderRadius="4px"
                              />
                            </div>
                            <div style={{ marginTop: "8px" }}>
                              <Skeleton
                                width="160px"
                                height="14px"
                                borderRadius="4px"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <Skeleton
                          width="100px"
                          height="16px"
                          borderRadius="4px"
                          style={{ marginRight: "20px" }}
                        />
                        <Skeleton
                          width="100px"
                          height="40px"
                          borderRadius="6px"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-12">
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <div className="tab-1">
                        <div className="row">
                          {new Array(8).fill(0).map((_, index) => (
                            <div
                              className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                              key={index}
                            >
                              <div className="nft__item">
                                <div className="author_list_pp">
                                  <Skeleton
                                    width="50px"
                                    height="50px"
                                    borderRadius="50%"
                                  />
                                </div>
                                <div className="nft__item_wrap">
                                  <Skeleton
                                    width="100%"
                                    height="auto"
                                    borderRadius="8px"
                                    style={{
                                      aspectRatio: "1 / 1",
                                      display: "block",
                                    }}
                                  />
                                </div>
                                <div className="nft__item_info">
                                  <Skeleton
                                    width="70%"
                                    height="18px"
                                    borderRadius="4px"
                                  />
                                  <div style={{ marginTop: "8px" }}>
                                    <Skeleton
                                      width="90px"
                                      height="14px"
                                      borderRadius="4px"
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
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
                      <img src={author.authorImage || AuthorImage} alt="" />

                      <i className="fa fa-check"></i>
                      <div className="profile_name">
                        <h4>
                          {author.authorName || `Author #${authorId}`}
                          <span className="profile_username">
                            @{author.authorId}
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
                        to=""
                        className="btn-main"
                        onClick={handleFollow}
                        type="button"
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
