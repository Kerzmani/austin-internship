import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Skeleton from "../UI/Skeleton";
import Countdown from "../UI/Countdown";

const ExploreItems = () => {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState("");

  async function fetchNFTS(selectedFilter) {
    try {
      setLoading(true);
      const url = selectedFilter
        ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${selectedFilter}`
        : `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore`;
      const { data } = await axios.get(url);

      console.log("API RESPONSE", data);

      setNfts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch NFTs:", error);
      setNfts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNFTS(filter);
  }, [filter]);

  useEffect(() => {
    window.scrollTo(0, 0);
   
  }, []);
  if (loading) {
    return (
      <>
        <div>
          <Skeleton width="200px" height="40px" borderRadius="4px" />
        </div>
        {new Array(8).fill(0).map((_, index) => (
          <div
            key={index}
            className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
            style={{ display: "block", backgroundSize: "cover" }}
          >
            <div className="nft__item">
              <div className="author_list_pp">
                <Skeleton width="50px" height="50px" borderRadius="50%" />
              </div>

              <div className="nft__item_wrap">
                <Skeleton
                  width="100%"
                  height="auto"
                  borderRadius="8px"
                  style={{ aspectRatio: "1 / 1", display: "block" }}
                />
              </div>

              <div className="nft__item_info">
                <Skeleton width="70%" height="18px" borderRadius="4px" />
                <div style={{ marginTop: "8px" }}>
                  <Skeleton width="90px" height="14px" borderRadius="4px" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </>
    );
  }
  return nfts.length > 0 ? (
    <>
      <div>
        <select id="filter-items" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {nfts.slice(0, visibleCount).map((nft, ) => (
        <div
          key={nft.id}
          className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
          style={{ display: "block", backgroundSize: "cover" }}
        >
          <div className="nft__item">
            <div className="author_list_pp">
              <Link
                to={`/author/${nft.authorId}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
              >
                <img className="lazy" src={nft.authorImage} alt="" />
                <i className="fa fa-check"></i>
              </Link>
            </div>
            {Number.isFinite(nft.expiryDate) && nft.expiryDate > 0 ? (
              <div className="de_countdown">
                <Countdown expiryDate={nft.expiryDate} />
              </div>
            ) : null}

            <div className="nft__item_wrap">
              <div className="nft__item_extra">
                <div className="nft__item_buttons">
                  <button>Buy Now</button>
                  <div className="nft__item_share">
                    <h4>Share</h4>
                    <button type="button" aria-label="Share on Facebook">
                      <i className="fa fa-facebook fa-lg"></i>
                    </button>
                    <button type="button" aria-label="Share on Twitter">
                      <i className="fa fa-twitter fa-lg"></i>
                    </button>
                    <button type="button" aria-label="Share by email">
                      <i className="fa fa-envelope fa-lg"></i>
                    </button>
                  </div>
                </div>
              </div>
              <Link to={`/item-details/${nft.nftId}`}>
                <img
                  src={nft.nftImage}
                  className="lazy nft__item_preview"
                  alt=""
                />
              </Link>
            </div>
            <div className="nft__item_info">
              <Link to={`/item-details/${nft.nftId}`}>
                <h4>{nft.title}</h4>
              </Link>
              <div className="nft__item_price">{nft.price} ETH</div>
              <div className="nft__item_like">
                <i className="fa fa-heart"></i>
                <span>{nft.likes}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      {visibleCount < nfts.length && (
        <div className="col-md-12 text-center">
          <button 
            to=""
            id="loadmore"
            className="btn-main lead"
            onClick = {(e) => {
              e.preventDefault();
              setVisibleCount((prev) => prev + 4);
            }}
            >
              Load More
            </button>
        </div>
      )}
    </>
  ) : (
    "NFT UNAVAILABLE"
  );
};

export default ExploreItems;
