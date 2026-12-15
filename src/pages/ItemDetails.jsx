import React, { useEffect, useState } from "react";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import AuthorImage from "../images/author_thumbnail.jpg";
import nftImage from "../images/nftImage.jpg";
import axios from "axios";
import Skeleton from "../components/UI/Skeleton";

const ItemDetails = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
useEffect(() => {
  async function fetchItemData() {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(
        `https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails?nftId=${itemId}`,
      );
      setItem(data || null);
    } catch (err) {
      setError("Failed to fetch item data");
    } finally {
      setLoading(false);
    }
  }
  fetchItemData();
}, [itemId]);


 

  

  if (loading) {
    return (
      <div id="wrapper">
        <div className="no-bottom no-top" id="content">
          <div id="top"></div>
          <section aria-label="section" className="mt90 sm-mt-0">
            <div className="container">
              <div className="row">
                <div className="col-md-6 text-center">
                  <Skeleton
                    width="100%"
                    height="auto"
                    borderRadius="10px"
                    style={{ aspectRatio: "1 / 1", display: "block" }}
                  />
                </div>
                <div className="col-md-6">
                  <div className="item_info">
                    <Skeleton
                      width="60%"
                      height="40px"
                      borderRadius="4px"
                      style={{ marginBottom: "15px" }}
                    />

                    <div style={{ display: "flex", marginBottom: "20px" }}>
                      <Skeleton
                        width="80px"
                        height="26px"
                        borderRadius="3px"
                        style={{ marginRight: "10px" }}
                      />
                      <Skeleton width="80px" height="26px" borderRadius="3px" />
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                      <Skeleton width="100%" height="14px" borderRadius="4px" />
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="95%"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton
                          width="80%"
                          height="14px"
                          borderRadius="4px"
                        />
                      </div>
                    </div>

                    <div className="d-flex flex-row">
                      <div className="mr40">
                        <Skeleton
                          width="48px"
                          height="14px"
                          borderRadius="4px"
                          style={{ marginBottom: "15px" }}
                        />
                        <div className="item_author">
                          <div className="author_list_pp">
                            <Skeleton
                              width="50px"
                              height="50px"
                              borderRadius="50%"
                            />
                          </div>
                          <div className="author_list_info">
                            <Skeleton
                              width="120px"
                              height="16px"
                              borderRadius="4px"
                            />
                          </div>
                        </div>
                      </div>
                      <div></div>
                    </div>

                    <div className="de_tab tab_simple">
                      <div className="de_tab_content">
                        <Skeleton
                          width="64px"
                          height="14px"
                          borderRadius="4px"
                          style={{ marginBottom: "15px" }}
                        />
                        <div className="item_author">
                          <div className="author_list_pp">
                            <Skeleton
                              width="50px"
                              height="50px"
                              borderRadius="50%"
                            />
                          </div>
                          <div className="author_list_info">
                            <Skeleton
                              width="120px"
                              height="16px"
                              borderRadius="4px"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="spacer-40"></div>
                      <Skeleton
                        width="48px"
                        height="14px"
                        borderRadius="4px"
                        style={{ marginBottom: "15px" }}
                      />
                      <div className="nft-item-price">
                        <Skeleton
                          width="24px"
                          height="24px"
                          borderRadius="50%"
                          style={{
                            display: "inline-block",
                            marginRight: "10px",
                            verticalAlign: "middle",
                          }}
                        />
                        <Skeleton
                          width="80px"
                          height="20px"
                          borderRadius="4px"
                          style={{
                            display: "inline-block",
                            verticalAlign: "middle",
                          }}
                        />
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
    return <div className="error-message">Error loading item details</div>;
  }

  if (!item) {
    return <div>Item Not Found </div>;
  }

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              <div className="col-md-6 text-center">
                <img
                  src={item.nftImage}
                  className="img-fluid img-rounded mb-sm-30 nft-image"
                  alt=""
                />
              </div>
              <div className="col-md-6">
                <div className="item_info">
                  <h2>{item.title} #{item.tag}</h2>

                  <div className="item_info_counts">
                    <div className="item_info_views">
                      <i className="fa fa-eye"></i>
                      {item.views}
                    </div>
                    <div className="item_info_like">
                      <i className="fa fa-heart"></i>
                      {item.likes}
                    </div>
                  </div>
                  <p>
                    {item.description}
                  </p>
                  <div className="d-flex flex-row">
                    <div className="mr40">
                      <h6>Owner</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${item.ownerId}`}>
                            <img className="lazy" src={item.ownerImage} alt="" />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${item.ownerId}`}>
                            {item.ownerName}
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                  <div className="de_tab tab_simple">
                    <div className="de_tab_content">
                      <h6>Creator</h6>
                      <div className="item_author">
                        <div className="author_list_pp">
                          <Link to={`/author/${item.creatorId}`}>
                            <img
                              className="lazy"
                              src={item.creatorImage}
                              alt=""
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <div className="author_list_info">
                          <Link to={`/author/${item.creatorId}`}>{item.creatorName}</Link>
                        </div>
                      </div>
                    </div>
                    <div className="spacer-40"></div>
                    <h6>Price</h6>
                    <div className="nft-item-price">
                      <img src={EthImage} alt="" />
                      <span>{item.price} ETH</span>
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
};

export default ItemDetails;
