import React, { useState, useEffect } from 'react';
import { Card, Button, Typography, Input, Slider, Tooltip, Progress, Drawer, message } from 'antd';
import {
    LeftOutlined,
    RightOutlined,
    SearchOutlined,
    BookOutlined,
    SettingOutlined,
    StarOutlined,
    StarFilled,
    FullscreenOutlined,
    DownloadOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import {
    addBookmark,
    removeBookmarkByPage,
    selectBookmarksByDocument,
    selectBookmarkByPage,
    loadBookmarksFromStorage
} from '../../redux/slices/bookmarkSlice';
import { saveBookmarksToStorage } from '../../utils/bookmarkStorage';
import './index.scss';

const { Title, Paragraph, Text } = Typography;
const { Search } = Input;

const DocumentReader = ({ document, onClose }) => {
    const dispatch = useDispatch();
    const [currentPage, setCurrentPage] = useState(0);
    const [fontSize, setFontSize] = useState(16);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [currentSearchIndex, setCurrentSearchIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showControls, setShowControls] = useState(true);

    // Redux selectors
    const bookmarks = useSelector(selectBookmarksByDocument(document.id));
    const currentBookmark = useSelector(selectBookmarkByPage(document.id, currentPage));

    // Load bookmarks from localStorage on component mount
    useEffect(() => {
        const savedBookmarks = JSON.parse(localStorage.getItem('mln101_bookmarks') || '[]');
        dispatch(loadBookmarksFromStorage(savedBookmarks));
    }, [dispatch]);

    const documentDatabase = {
        1: {
            title: "Tuyên ngôn của Đảng Cộng sản",
            author: "Karl Marx & Friedrich Engels",
            totalPages: 8,
            content: [
                {
                    page: 1,
                    title: "Lời tựa",
                    text: `Một bóng ma đang ám ảnh châu Âu - bóng ma của chủ nghĩa cộng sản. Tất cả các lực lượng của châu Âu cũ đã liên minh lại để săn đuổi bóng ma này: Giáo hoàng và Sa hoàng, Metternich và Guizot, những người cấp tiến Pháp và những người cảnh sát Đức.`
                },
                {
                    page: 2,
                    title: "I. Tư sản và vô sản",
                    text: `Lịch sử của tất cả các xã hội từ trước đến nay là lịch sử đấu tranh giai cấp. Người tự do và nô lệ, quí tộc và bình dân, chúa đất và nông nô, thợ cả và thợ học việc, nói tóm lại, những người áp bức và những người bị áp bức, luôn luôn đối lập với nhau, tiến hành một cuộc đấu tranh không ngừng.`
                },
                {
                    page: 3,
                    title: "II. Những người vô sản và những người cộng sản",
                    text: `Những người cộng sản có điểm gì chung với những người vô sản nói chung? Những người cộng sản không phải là một đảng riêng biệt, đối lập với các đảng công nhân khác. Họ không có lợi ích nào khác với lợi ích của toàn bộ giai cấp vô sản.`
                },
                {
                    page: 4,
                    title: "III. Văn học xã hội chủ nghĩa và cộng sản chủ nghĩa",
                    text: `Chúng ta đã thấy rằng những người cộng sản là những người thực tiễn nhất trong tất cả các đảng công nhân ở tất cả các nước; họ có lý luận tiên tiến nhất và hiểu rõ nhất về điều kiện, tiến trình và kết quả chung của phong trào vô sản.`
                },
                {
                    page: 5,
                    title: "IV. Thái độ của những người cộng sản đối với các đảng đối lập",
                    text: `Sau khi đã trình bày quan điểm của những người cộng sản về mối quan hệ giữa những người cộng sản và những người vô sản, chúng ta hãy xem xét thái độ của những người cộng sản đối với các đảng công nhân đã thành lập ở các nước khác nhau.`
                },
                {
                    page: 6,
                    title: "Kết luận",
                    text: `Những người cộng sản coi thường việc che giấu quan điểm và ý định của mình. Họ công khai tuyên bố rằng mục tiêu của họ chỉ có thể đạt được bằng cách lật đổ bằng bạo lực toàn bộ trật tự xã hội hiện tại.`
                }
            ]
        },
        2: {
            title: "Tư bản - Quyển I",
            author: "Karl Marx",
            totalPages: 12,
            content: [
                {
                    page: 1,
                    title: "Lời tựa",
                    text: `Tác phẩm này nghiên cứu chế độ sản xuất tư bản chủ nghĩa và những quan hệ sản xuất và trao đổi tương ứng với chế độ đó. Nước Anh là nơi điển hình của chế độ sản xuất đó. Đó là lý do tại sao tôi dùng nước Anh làm ví dụ chính để minh họa cho những lý luận của tôi.`
                },
                {
                    page: 2,
                    title: "Chương I: Hàng hóa",
                    text: `Sự giàu có của những xã hội trong đó thống trị phương thức sản xuất tư bản chủ nghĩa biểu hiện ra như là "một khối hàng hóa khổng lồ", và hàng hóa đơn lẻ là hình thái nguyên tố của sự giàu có đó.`
                },
                {
                    page: 3,
                    title: "Chương II: Quá trình trao đổi",
                    text: `Hàng hóa không thể tự đi đến thị trường và tự trao đổi với nhau. Muốn thế, chúng ta phải tìm đến những người sở hữu hàng hóa, những người có ý chí và ý thức, những người có thể trao đổi hàng hóa của mình với hàng hóa của người khác.`
                },
                {
                    page: 4,
                    title: "Chương III: Tiền tệ hay lưu thông hàng hóa",
                    text: `Tiền tệ xuất hiện như là kết quả tự nhiên của quá trình trao đổi hàng hóa. Trong quá trình trao đổi, hàng hóa được chuyển hóa thành tiền tệ, và tiền tệ lại được chuyển hóa thành hàng hóa.`
                },
                {
                    page: 5,
                    title: "Chương IV: Chuyển hóa tiền thành tư bản",
                    text: `Công thức chung của tư bản là M - T - M', nghĩa là tiền được chuyển hóa thành hàng hóa, và hàng hóa lại được chuyển hóa thành tiền với số lượng lớn hơn.`
                },
                {
                    page: 6,
                    title: "Chương V: Quá trình lao động và quá trình tạo ra giá trị",
                    text: `Quá trình lao động là quá trình mà con người sử dụng công cụ lao động để tác động vào đối tượng lao động, nhằm tạo ra sản phẩm có ích. Trong chế độ tư bản chủ nghĩa, quá trình lao động đồng thời là quá trình tạo ra giá trị.`
                },
                {
                    page: 7,
                    title: "Chương VI: Tư bản bất biến và tư bản khả biến",
                    text: `Tư bản bất biến là phần tư bản được chuyển vào sản phẩm mà không thay đổi về lượng. Tư bản khả biến là phần tư bản được chuyển vào sản phẩm và thay đổi về lượng.`
                },
                {
                    page: 8,
                    title: "Chương VII: Tỷ suất giá trị thặng dư",
                    text: `Tỷ suất giá trị thặng dư là tỷ lệ giữa giá trị thặng dư và tư bản khả biến. Nó biểu hiện mức độ bóc lột lao động của tư bản đối với công nhân.`
                },
                {
                    page: 9,
                    title: "Chương VIII: Ngày lao động",
                    text: `Ngày lao động là thời gian mà công nhân phải làm việc cho nhà tư bản. Trong chế độ tư bản chủ nghĩa, nhà tư bản luôn muốn kéo dài ngày lao động để tăng giá trị thặng dư.`
                },
                {
                    page: 10,
                    title: "Chương IX: Tỷ suất và khối lượng giá trị thặng dư",
                    text: `Tỷ suất giá trị thặng dư và khối lượng giá trị thặng dư là hai khái niệm khác nhau. Tỷ suất biểu hiện mức độ bóc lột, còn khối lượng biểu hiện quy mô tuyệt đối của giá trị thặng dư.`
                },
                {
                    page: 11,
                    title: "Chương X: Khái niệm về giá trị thặng dư tương đối",
                    text: `Giá trị thặng dư tương đối là giá trị thặng dư được tạo ra bằng cách rút ngắn thời gian lao động cần thiết thông qua việc nâng cao năng suất lao động.`
                },
                {
                    page: 12,
                    title: "Kết luận",
                    text: `Tư bản là quan hệ xã hội được vật thể hóa. Nó không phải là vật, mà là quan hệ bóc lột giữa giai cấp tư sản và giai cấp công nhân. Giá trị thặng dư là nguồn gốc của lợi nhuận trong chủ nghĩa tư bản.`
                }
            ]
        },
        3: {
            title: "Chống Dühring",
            author: "Friedrich Engels",
            totalPages: 10,
            content: [
                {
                    page: 1,
                    title: "Lời tựa",
                    text: `Tác phẩm này được viết để phê phán những quan điểm sai lầm của Eugen Dühring về triết học, kinh tế chính trị và chủ nghĩa xã hội. Dühring đã cố gắng tạo ra một "hệ thống" mới, nhưng thực chất chỉ là sự pha trộn của các quan điểm duy tâm và siêu hình.`
                },
                {
                    page: 2,
                    title: "Phần I: Triết học",
                    text: `Chủ nghĩa duy vật biện chứng là phương pháp luận khoa học để nhận thức và cải tạo thế giới. Nó nghiên cứu sự vật trong mối liên hệ, vận động và phát triển, thừa nhận tính khách quan của thế giới.`
                },
                {
                    page: 3,
                    title: "Phần II: Kinh tế chính trị",
                    text: `Kinh tế chính trị Mác-Lênin nghiên cứu những quy luật kinh tế của sự vận động và phát triển của các hình thái kinh tế - xã hội. Nó phân tích các quan hệ sản xuất và trao đổi trong các giai đoạn lịch sử khác nhau.`
                },
                {
                    page: 4,
                    title: "Phần III: Chủ nghĩa xã hội",
                    text: `Chủ nghĩa xã hội khoa học là học thuyết về giải phóng giai cấp công nhân và toàn thể nhân loại khỏi áp bức, bóc lột. Nó chỉ ra con đường tất yếu dẫn đến chủ nghĩa xã hội và chủ nghĩa cộng sản.`
                },
                {
                    page: 5,
                    title: "Quy luật thống nhất và đấu tranh của các mặt đối lập",
                    text: `Đây là quy luật cơ bản nhất của phép biện chứng. Mọi sự vật đều chứa đựng những mặt đối lập, chúng vừa thống nhất vừa đấu tranh với nhau, tạo nên nguồn gốc của sự vận động và phát triển.`
                },
                {
                    page: 6,
                    title: "Quy luật chuyển hóa từ lượng thành chất",
                    text: `Sự thay đổi về lượng dẫn đến sự thay đổi về chất. Khi lượng tích lũy đến một mức độ nhất định, sẽ xảy ra bước nhảy vọt về chất, tạo ra sự vật mới với chất mới.`
                },
                {
                    page: 7,
                    title: "Quy luật phủ định của phủ định",
                    text: `Sự phát triển diễn ra theo hình xoáy ốc, trong đó mỗi giai đoạn mới phủ định giai đoạn cũ nhưng lại giữ lại những yếu tố tích cực của nó.`
                },
                {
                    page: 8,
                    title: "Vật chất và ý thức",
                    text: `Vật chất có trước ý thức, quyết định ý thức và tồn tại khách quan, độc lập với ý thức con người. Ý thức là sản phẩm của vật chất, là sự phản ánh của vật chất vào não bộ con người.`
                },
                {
                    page: 9,
                    title: "Thực tiễn và nhận thức",
                    text: `Thực tiễn là cơ sở của nhận thức, là tiêu chuẩn của chân lý. Nhận thức bắt đầu từ thực tiễn và quay trở lại phục vụ thực tiễn.`
                },
                {
                    page: 10,
                    title: "Kết luận",
                    text: `Chủ nghĩa duy vật biện chứng là vũ khí tư tưởng của giai cấp công nhân trong cuộc đấu tranh cách mạng. Nó cung cấp phương pháp luận khoa học để nhận thức và cải tạo thế giới.`
                }
            ]
        },
        4: {
            title: "Nhà nước và cách mạng",
            author: "Vladimir Lenin",
            totalPages: 9,
            content: [
                {
                    page: 1,
                    title: "Lời tựa",
                    text: `Tác phẩm này được viết trong thời kỳ cách mạng Tháng Mười Nga, nhằm làm sáng tỏ vấn đề nhà nước và cách mạng trong học thuyết Mác-Lênin. Lenin đã phát triển lý thuyết về nhà nước và cách mạng dựa trên những nguyên lý của Marx và Engels.`
                },
                {
                    page: 2,
                    title: "Chương I: Xã hội có giai cấp và nhà nước",
                    text: `Nhà nước xuất hiện khi xã hội phân chia thành giai cấp đối kháng. Nó là công cụ của giai cấp thống trị để đàn áp giai cấp bị trị. Trong chế độ tư bản chủ nghĩa, nhà nước là công cụ của giai cấp tư sản.`
                },
                {
                    page: 3,
                    title: "Chương II: Kinh nghiệm của các cuộc cách mạng 1848-1851",
                    text: `Marx đã rút ra những bài học quan trọng từ các cuộc cách mạng 1848-1851 ở châu Âu. Ông nhận thấy rằng giai cấp tư sản không thể tự giải quyết được những mâu thuẫn của chủ nghĩa tư bản.`
                },
                {
                    page: 4,
                    title: "Chương III: Kinh nghiệm của Công xã Paris (1871)",
                    text: `Công xã Paris là hình thức đầu tiên của chuyên chính vô sản. Nó đã thực hiện những biện pháp cách mạng để xây dựng nhà nước mới của giai cấp công nhân.`
                },
                {
                    page: 5,
                    title: "Chương IV: Tiếp tục. Những giải thích bổ sung của Engels",
                    text: `Engels đã bổ sung và phát triển lý thuyết về nhà nước và cách mạng của Marx. Ông nhấn mạnh tính tất yếu của việc phá vỡ bộ máy nhà nước cũ và xây dựng nhà nước mới.`
                },
                {
                    page: 6,
                    title: "Chương V: Cơ sở kinh tế của sự tiêu vong của nhà nước",
                    text: `Nhà nước sẽ tiêu vong khi chủ nghĩa cộng sản được xây dựng hoàn chỉnh. Khi đó, không còn giai cấp đối kháng, không còn cần thiết phải có nhà nước để đàn áp giai cấp này bằng giai cấp khác.`
                },
                {
                    page: 7,
                    title: "Chương VI: Sự tha hóa của chủ nghĩa Mác",
                    text: `Sau khi Marx và Engels qua đời, nhiều người đã xuyên tạc và tha hóa chủ nghĩa Mác. Họ cố gắng làm cho chủ nghĩa Mác trở thành "ôn hòa" và "cải lương".`
                },
                {
                    page: 8,
                    title: "Chương VII: Kinh nghiệm của các cuộc cách mạng Nga 1905 và 1917",
                    text: `Các cuộc cách mạng Nga đã cung cấp kinh nghiệm quý báu về cách thức tiến hành cách mạng xã hội chủ nghĩa. Đặc biệt là cách mạng Tháng Mười đã chứng minh tính đúng đắn của lý thuyết Mác-Lênin.`
                },
                {
                    page: 9,
                    title: "Kết luận",
                    text: `Cách mạng xã hội chủ nghĩa là tất yếu và không thể tránh khỏi. Giai cấp công nhân phải đấu tranh để lật đổ chế độ tư bản chủ nghĩa và xây dựng chế độ xã hội chủ nghĩa.`
                }
            ]
        },
        5: {
            title: "Biện chứng của tự nhiên",
            author: "Friedrich Engels",
            totalPages: 7,
            content: [
                {
                    page: 1,
                    title: "Lời tựa",
                    text: `Tác phẩm này nghiên cứu về các quy luật biện chứng trong tự nhiên và mối quan hệ giữa triết học với khoa học tự nhiên. Engels đã chứng minh rằng tự nhiên vận động theo những quy luật biện chứng.`
                },
                {
                    page: 2,
                    title: "Chương I: Vật chất và vận động",
                    text: `Vật chất và vận động không thể tách rời nhau. Vật chất tồn tại trong vận động, và vận động là thuộc tính cố hữu của vật chất. Không có vật chất nào không vận động, và không có vận động nào không có vật chất.`
                },
                {
                    page: 3,
                    title: "Chương II: Không gian và thời gian",
                    text: `Không gian và thời gian là những hình thức tồn tại của vật chất. Không gian là hình thức tồn tại về mặt vị trí, thời gian là hình thức tồn tại về mặt trình tự.`
                },
                {
                    page: 4,
                    title: "Chương III: Sự thống nhất của thế giới",
                    text: `Thế giới là thống nhất trong tính vật chất của nó. Tất cả các hiện tượng trong tự nhiên, xã hội và tư duy đều là những hình thức khác nhau của vật chất vận động.`
                },
                {
                    page: 5,
                    title: "Chương IV: Các quy luật biện chứng trong tự nhiên",
                    text: `Trong tự nhiên, các quy luật biện chứng thể hiện ở sự chuyển hóa từ lượng thành chất, sự thống nhất và đấu tranh của các mặt đối lập, và sự phủ định của phủ định.`
                },
                {
                    page: 6,
                    title: "Chương V: Triết học và khoa học tự nhiên",
                    text: `Triết học cung cấp phương pháp luận cho khoa học tự nhiên, giúp các nhà khoa học hiểu được bản chất của các hiện tượng tự nhiên và tìm ra những quy luật chi phối chúng.`
                },
                {
                    page: 7,
                    title: "Kết luận",
                    text: `Biện chứng của tự nhiên chứng minh rằng tự nhiên vận động theo những quy luật khách quan. Con người có thể nhận thức và vận dụng những quy luật này để cải tạo tự nhiên phục vụ lợi ích của mình.`
                }
            ]
        }
    };

    // Get document content by ID
    const documentContent = documentDatabase[document.id] || documentDatabase[1];

    const handleSearch = (value) => {
        if (!value.trim()) {
            setSearchResults([]);
            return;
        }

        const results = [];
        documentContent.content.forEach((page, pageIndex) => {
            const text = page.text.toLowerCase();
            const searchValue = value.toLowerCase();
            let index = text.indexOf(searchValue);

            while (index !== -1) {
                results.push({
                    page: pageIndex,
                    position: index,
                    context: page.text.substring(Math.max(0, index - 50), index + searchValue.length + 50)
                });
                index = text.indexOf(searchValue, index + 1);
            }
        });

        setSearchResults(results);
        setCurrentSearchIndex(0);
        if (results.length > 0) {
            setCurrentPage(results[0].page);
        }
    };

    const goToNextSearch = () => {
        if (searchResults.length > 0) {
            const nextIndex = (currentSearchIndex + 1) % searchResults.length;
            setCurrentSearchIndex(nextIndex);
            setCurrentPage(searchResults[nextIndex].page);
        }
    };

    const goToPrevSearch = () => {
        if (searchResults.length > 0) {
            const prevIndex = currentSearchIndex === 0 ? searchResults.length - 1 : currentSearchIndex - 1;
            setCurrentSearchIndex(prevIndex);
            setCurrentPage(searchResults[prevIndex].page);
        }
    };

    const handleAddBookmark = () => {
        if (!currentBookmark) {
            const bookmarkData = {
                documentId: document.id,
                page: currentPage,
                title: documentContent.content[currentPage]?.title || `Trang ${currentPage + 1}`,
                timestamp: new Date().toLocaleString()
            };

            dispatch(addBookmark(bookmarkData));

            // Save to localStorage
            const allBookmarks = JSON.parse(localStorage.getItem('mln101_bookmarks') || '[]');
            allBookmarks.push({
                id: `${document.id}-${currentPage}`,
                ...bookmarkData
            });
            localStorage.setItem('mln101_bookmarks', JSON.stringify(allBookmarks));

            message.success(`Đã thêm bookmark: ${bookmarkData.title}`);
        } else {
            message.warning('Trang này đã được bookmark rồi');
        }
    };

    const handleRemoveBookmark = () => {
        if (currentBookmark) {
            dispatch(removeBookmarkByPage({ documentId: document.id, page: currentPage }));

            // Remove from localStorage
            const allBookmarks = JSON.parse(localStorage.getItem('mln101_bookmarks') || '[]');
            const updatedBookmarks = allBookmarks.filter(
                bookmark => bookmark.id !== `${document.id}-${currentPage}`
            );
            localStorage.setItem('mln101_bookmarks', JSON.stringify(updatedBookmarks));

            message.success('Đã xóa bookmark');
        }
    };

    const goToBookmark = (bookmark) => {
        setCurrentPage(bookmark.page);
    };

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
    };

    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'ArrowLeft' && currentPage > 0) {
                setCurrentPage(currentPage - 1);
            } else if (e.key === 'ArrowRight' && currentPage < documentContent.content.length - 1) {
                setCurrentPage(currentPage + 1);
            } else if (e.key === 'Escape') {
                setIsFullscreen(false);
            }
        };

        // Check if document exists before adding event listener
        if (typeof document !== 'undefined' && document.addEventListener) {
            document.addEventListener('keydown', handleKeyPress);
            return () => document.removeEventListener('keydown', handleKeyPress);
        }
    }, [currentPage, documentContent.content.length]);

    const currentContent = documentContent.content[currentPage];
    const progress = ((currentPage + 1) / documentContent.content.length) * 100;

    return (
        <div className={`document-reader ${isFullscreen ? 'fullscreen' : ''}`}>
            {/* Header */}
            <div className="reader-header">
                <div className="header-left">
                    <Button icon={<LeftOutlined />} onClick={onClose}>
                        Quay lại
                    </Button>
                    <Title level={4} className="document-title">
                        {documentContent.title}
                    </Title>
                </div>

                <div className="header-right">
                    <Search
                        placeholder="Tìm kiếm trong tài liệu..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onSearch={handleSearch}
                        style={{ width: 200 }}
                        enterButton={<SearchOutlined />}
                    />

                    <Tooltip title={currentBookmark ? "Xóa bookmark" : "Thêm bookmark"}>
                        <Button
                            icon={currentBookmark ? <StarFilled /> : <StarOutlined />}
                            onClick={currentBookmark ? handleRemoveBookmark : handleAddBookmark}
                            type={currentBookmark ? "primary" : "default"}
                            style={currentBookmark ? {
                                backgroundColor: '#ffd700',
                                borderColor: '#ffd700',
                                color: '#000'
                            } : {}}
                        />
                    </Tooltip>

                    <Tooltip title="Xem Bookmarks">
                        <Button icon={<BookOutlined />} onClick={() => setShowControls(!showControls)} />
                    </Tooltip>

                    <Tooltip title="Toàn màn hình">
                        <Button icon={<FullscreenOutlined />} onClick={toggleFullscreen} />
                    </Tooltip>

                    <Tooltip title="Tải xuống">
                        <Button icon={<DownloadOutlined />} />
                    </Tooltip>
                </div>
            </div>

            {/* Progress Bar */}
            <Progress percent={progress} showInfo={false} strokeColor="#1976d2" />

            {/* Main Content */}
            <div className="reader-content">
                <div className="content-wrapper">
                    <Card className="page-card">
                        <div className="page-header">
                            <Title level={3}>{currentContent?.title}</Title>
                            <Text type="secondary">Trang {currentPage + 1} / {documentContent.content.length}</Text>
                        </div>

                        <div
                            className="page-content"
                            style={{ fontSize: `${fontSize}px` }}
                        >
                            <Paragraph>
                                {currentContent?.text}
                            </Paragraph>
                        </div>
                    </Card>
                </div>

                {/* Navigation */}
                <div className="navigation">
                    <Button
                        icon={<LeftOutlined />}
                        onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                        disabled={currentPage === 0}
                    >
                        Trang trước
                    </Button>

                    <div className="page-info">
                        {currentPage + 1} / {documentContent.content.length}
                    </div>

                    <Button
                        icon={<RightOutlined />}
                        onClick={() => setCurrentPage(Math.min(documentContent.content.length - 1, currentPage + 1))}
                        disabled={currentPage === documentContent.content.length - 1}
                    >
                        Trang sau
                    </Button>
                </div>
            </div>

            {/* Controls Panel */}
            <div className="controls-panel">
                <div className="control-group">
                    <Text strong>Font size: {fontSize}px</Text>
                    <Slider
                        min={12}
                        max={24}
                        value={fontSize}
                        onChange={(value) => setFontSize(value)}
                        style={{ width: 150 }}
                        tooltip={{ formatter: (value) => `${value}px` }}
                    />
                </div>

                {searchResults.length > 0 && (
                    <div className="search-results">
                        <Text strong>Tìm thấy {searchResults.length} kết quả</Text>
                        <div className="search-navigation">
                            <Button size="small" onClick={goToPrevSearch}>
                                <LeftOutlined />
                            </Button>
                            <Text>{currentSearchIndex + 1} / {searchResults.length}</Text>
                            <Button size="small" onClick={goToNextSearch}>
                                <RightOutlined />
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Bookmarks Drawer */}
            <Drawer
                title="Bookmarks"
                placement="right"
                onClose={() => setShowControls(false)}
                open={showControls}
                width={300}
            >
                <div className="bookmarks-list">
                    {bookmarks.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                            <Text type="secondary">Chưa có bookmark nào</Text>
                        </div>
                    ) : (
                        bookmarks.map((bookmark, index) => (
                            <Card
                                key={bookmark.id}
                                size="small"
                                className="bookmark-item"
                                actions={[
                                    <Button
                                        type="text"
                                        icon={<DeleteOutlined />}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            dispatch(removeBookmarkByPage({ documentId: document.id, page: bookmark.page }));

                                            // Remove from localStorage
                                            const allBookmarks = JSON.parse(localStorage.getItem('mln101_bookmarks') || '[]');
                                            const updatedBookmarks = allBookmarks.filter(b => b.id !== bookmark.id);
                                            localStorage.setItem('mln101_bookmarks', JSON.stringify(updatedBookmarks));

                                            message.success('Đã xóa bookmark');
                                        }}
                                        danger
                                    />
                                ]}
                            >
                                <div onClick={() => goToBookmark(bookmark)} style={{ cursor: 'pointer' }}>
                                    <Text strong>{bookmark.title}</Text>
                                    <br />
                                    <Text type="secondary">Trang {bookmark.page + 1}</Text>
                                    <br />
                                    <Text type="secondary" style={{ fontSize: '12px' }}>{bookmark.timestamp}</Text>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </Drawer>
        </div>
    );
};

export default DocumentReader;
