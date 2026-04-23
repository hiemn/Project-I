const articles = [
    {
        _id: '1',
        title: 'Nên tưới cây bằng nước máy hay nước đun sôi để nguội?',
        summary: 'Vì sao lại lựa chọn hai loại nước này?...',
        content: `
  <h2>Nước máy hay nước đun sôi tốt hơn cho cây</h2>
<p>Trong 2 loại nước thì nước đun sôi để nguội được xem là lựa chọn tốt hơn cho cây. Vì đã loại bỏ được phần lớn clo. Tuy nhiên nếu bạn muốn tiết kiệm thời gian, có thể dùng nước máy lắng khoảng 1-2 ngày rồi tưới cho cây.</p>

<h2>Nước máy</h2>
<h4>Ưu điểm:</h4>
<ul>
    <li>Tiện lợi, dễ dàng sử dụng.</li>
    <li>Có sẵn trong mọi nhà.</li>
</ul>
<h4>Nhược điểm:</h4>
<ul>
    <li>Chứa clo: Clo được thêm vào nước máy để diệt khuẩn, nhưng lại có thể gây hại cho rễ cây, làm chậm quá trình phát triển của cây.</li>
    <li>Các chất hóa học khác: Ngoài clo, nước máy còn có thể chứa các chất hóa học khác như flo, kim loại nặng,… ảnh hưởng đến chất lượng đất và cây trồng.</li>
</ul>

<h2>Nước đun sôi để nguội</h2>
<h4>Ưu điểm:</h4>
<ul>
    <li>Loại bỏ clo: Quá trình đun sôi giúp loại bỏ phần lớn clo có trong nước, giảm thiểu tác hại đến cây.</li>
    <li>An toàn: Nước đun sôi để nguội thường được xem là an toàn hơn cho cây trồng.</li>
</ul>
<h4>Nhược điểm:</h4>
<ul>
    <li>Mất thời gian: Quá trình đun sôi và để nguội nước khá tốn thời gian.</li>
    <li>Mất các khoáng chất: Đun sôi có thể làm mất đi một số khoáng chất có lợi cho cây.</li>
</ul>

<h2>Những loại nước tưới cây tốt nhất</h2>
<p>Khi chăm sóc cây cảnh, việc chọn đúng loại nước để tưới cây là rất quan trọng để đảm bảo cây phát triển khỏe mạnh. Dưới đây là một số loại nước tưới cây tốt nhất:</p>

<ol>
    <li>
        <strong>Nước mưa</strong>
        <p>Đây là nguồn nước tự nhiên và tốt nhất cho cây trồng vì nó không chứa chất hóa học như clo hay fluoride, thường có trong nước máy. Nước mưa còn có độ pH trung tính, rất lý tưởng cho cây cảnh. Tuy nhiên ở một số khu vực ô nhiễm, nước mưa có thể chứa chất độc hại cần lưu ý.</p>
    </li>
    <li>
        <strong>Nước gạo</strong>
        <p>Nước vo gạo chứa nhiều dưỡng chất như vitamin B và khoáng chất, rất tốt cho cây cảnh. Bạn có thể dùng nước vo gạo để tưới cây khoảng 1-2 lần/tuần.</p>
    </li>
    <li>
        <strong>Nước giếng</strong>
        <p>Nước giếng là nguồn nước ngầm tự nhiên, thường không chứa hóa chất và rất phù hợp để tưới cây. Tuy nhiên, bạn cần kiểm tra độ pH và hàm lượng khoáng chất trong nước giếng để đảm bảo nó phù hợp với cây trồng của bạn.</p>
    </li>
    <li>
        <strong>Nước trà loãng</strong>
        <p>Trà loãng chứa nhiều chất chống oxy hóa và một lượng nhỏ caffeine, có thể kích thích sự phát triển của cây. Tuy nhiên, chỉ nên dùng trà không đường và không sữa để tránh làm hỏng đất và rễ cây.</p>
    </li>
    <li>
        <strong>Nước từ vỏ trứng</strong>
        <p>Nước ngâm vỏ trứng là nguồn canxi tự nhiên giúp cây cứng cáp và phát triển rễ khỏe mạnh. Bạn chỉ cần ngâm vỏ trứng trong nước vài ngày rồi dùng nước này để tưới cây.</p>
    </li>
    <li>
        <strong>Nước từ bể cá</strong>
        <p>Nước trong bể cá chứa nhiều chất dinh dưỡng từ phân cá và thức ăn dư thừa, là nguồn nước tự nhiên rất tốt cho cây trồng. Tuy nhiên, bạn cần đảm bảo nước không quá bẩn hoặc chứa nhiều chất hóa học để tránh làm hại cây.</p>
    </li>
    <li>
        <strong>Nước lên men từ trái cây</strong>
        <p>Bạn có thể sử dụng nước lên men từ trái cây như chuối, cam, hoặc táo để tưới cây. Nước lên men này chứa nhiều enzyme và dưỡng chất, giúp cây hấp thụ dinh dưỡng dễ dàng hơn.</p>
    </li>
    <li>
        <strong>Nước từ các loại rau củ</strong>
        <p>Khi luộc rau củ, bạn có thể giữ lại nước luộc để nguội và dùng tưới cây. Nước này chứa nhiều vitamin và khoáng chất có lợi, giúp cây phát triển tốt hơn.</p>
    </li>
</ol>

<h2>Một số lưu ý khi tưới cây</h2>
<ul>
    <li><strong>Thời điểm tưới:</strong> Nên tưới cây vào sáng sớm hoặc chiều mát để tránh nước bốc hơi nhanh và giảm thiểu sự tác động của ánh nắng mặt trời lên cây.</li>
    <li><strong>Lượng nước:</strong> Tưới đủ ẩm cho đất, không nên tưới quá nhiều hoặc quá ít.</li>
    <li><strong>Cách tưới:</strong> Tưới trực tiếp vào gốc cây, để tránh làm ướt lá và tạo điều kiện cho nấm bệnh phát triển.</li>
</ul>

<h2>Kết luận:</h2>
<p>Việc lựa chọn loại nước tưới cây phụ thuộc vào nhiều yếu tố như loại cây, điều kiện thời tiết, và sự tiện lợi của người trồng. Tuy nhiên, nếu có điều kiện, bạn nên ưu tiên sử dụng nước đun sôi để nguội hoặc nước mưa để đảm bảo sức khỏe cho cây trồng.</p>
        `,
        image: '/img/news/nen-tuoi-cay-bang-nuoc-may-hay-nuoc-dun-soi-de-nguoi.jpg'
    },
    {
        _id: '2',
        title: '8 yếu tố giúp cây trồng trong nhà luôn xanh tốt',
        summary: 'Trong thời đại hiện nay, cây trồng trong nhà...',
        content: `
            <h2>8 yếu tố giúp cây trồng trong nhà luôn xanh tốt</h2>
<p>Nếu bạn có thể đảm bảo được 8 yếu tố này thì cây của bạn sẽ luôn xanh tốt và phát triển mạnh mẽ.</p>

<ol>
    <li>
        <strong>Ánh sáng</strong>
        <p>Ánh sáng là yếu tố quan trọng hàng đầu đối với sự phát triển của cây trồng. Mỗi loại cây có nhu cầu ánh sáng khác nhau, từ ánh sáng trực tiếp đến ánh sáng gián tiếp hay ánh sáng yếu. Việc hiểu rõ nhu cầu ánh sáng của từng loại cây giúp bạn đặt chúng ở vị trí phù hợp trong nhà.</p>
        <p>Ví dụ, các loại cây như cây lưỡi hổ, cây kim tiền, và cây dương xỉ thường ưa thích ánh sáng gián tiếp và có thể sống tốt trong điều kiện ánh sáng yếu. Ngược lại, những cây như cây xương rồng, cây bàng Singapore, và cây lô hội cần ánh sáng trực tiếp để phát triển tốt.</p>
        <p>Một số mẹo để cung cấp đủ ánh sáng cho cây trồng trong nhà bao gồm:</p>
        <ul>
            <li>Đặt cây gần cửa sổ hoặc nơi có ánh sáng tự nhiên.</li>
            <li>Sử dụng rèm cửa để điều chỉnh mức độ ánh sáng trực tiếp.</li>
            <li>Sử dụng đèn LED chuyên dụng cho cây trồng nếu nhà bạn không có đủ ánh sáng tự nhiên.</li>
        </ul>
    </li>
    <li>
        <strong>Nước</strong>
        <p>Cung cấp nước đúng cách là yếu tố then chốt giúp cây trồng phát triển khỏe mạnh. Mỗi loại cây có nhu cầu nước khác nhau, và việc tưới nước không đúng cách có thể gây hại cho cây. Để xác định khi nào cần tưới nước, bạn có thể kiểm tra độ ẩm của đất bằng cách chọc ngón tay vào đất khoảng 2-3 cm. Nếu đất còn ẩm, bạn không cần tưới thêm nước. Ngược lại, nếu đất khô, đó là lúc bạn cần tưới nước cho cây.</p>
        <p>Một số lưu ý khi tưới nước cho cây trồng trong nhà:</p>
        <ul>
            <li>Sử dụng nước ở nhiệt độ phòng để tránh sốc nhiệt cho cây.</li>
            <li>Đảm bảo chậu cây có lỗ thoát nước để tránh ngập úng.</li>
            <li>Tưới nước đều khắp bề mặt đất để đảm bảo rễ cây hấp thụ đủ nước.</li>
        </ul>
    </li>
    <li>
        <strong>Độ ẩm</strong>
        <p>Độ ẩm không khí cũng ảnh hưởng lớn đến sự phát triển của cây trồng trong nhà. Đa số cây trồng trong nhà ưa thích môi trường ẩm. Để duy trì độ ẩm cần thiết, bạn có thể sử dụng máy tạo độ ẩm hoặc phun sương nhẹ lên lá cây hàng ngày. Đặc biệt, vào mùa đông khi không khí trong nhà thường khô hơn, việc duy trì độ ẩm trở nên quan trọng hơn bao giờ hết.</p>
    </li>
    <li>
        <strong>Nhiệt độ</strong>
        <p>Nhiệt độ lý tưởng cho cây trồng trong nhà thường dao động từ 18-24 độ C. Tuy nhiên, mỗi loại cây có thể chịu được nhiệt độ khác nhau. Ví dụ, các loại cây nhiệt đới như cây trầu bà, cây dương xỉ, và cây lan ý thường ưa thích nhiệt độ trung bình, trong khi các loại cây xương rồng và cây sen đá có thể chịu được nhiệt độ thấp hơn. Tránh đặt cây gần các thiết bị tỏa nhiệt như máy điều hòa, lò sưởi, hoặc cửa sổ có ánh nắng mặt trời trực tiếp chiếu vào, vì nhiệt độ thay đổi đột ngột có thể gây sốc cho cây.</p>
    </li>
    <li>
        <strong>Dinh dưỡng</strong>
        <p>Cây trồng trong nhà cần dinh dưỡng để phát triển khỏe mạnh. Việc bón phân đều đặn giúp cây có đủ dưỡng chất cần thiết. Bạn nên chọn loại phân bón phù hợp với từng loại cây và tuân theo hướng dẫn sử dụng để tránh bón quá nhiều gây hại cho cây. Thường xuyên kiểm tra lá cây để phát hiện sớm các dấu hiệu thiếu dinh dưỡng như lá vàng, lá khô, hoặc cây còi cọc.</p>
        <p>Một số loại phân bón phổ biến cho cây trồng trong nhà:</p>
        <ul>
            <li>Phân bón hữu cơ: Cung cấp dinh dưỡng tự nhiên và an toàn cho cây.</li>
            <li>Phân bón hóa học: Dễ sử dụng và hiệu quả nhanh chóng, nhưng cần tuân theo hướng dẫn sử dụng cẩn thận.</li>
            <li>Phân bón lỏng: Dễ dàng hấp thụ qua rễ và lá cây.</li>
        </ul>
    </li>
    <li>
        <strong>Đất</strong>
        <p>Đất là môi trường sống và cung cấp dinh dưỡng cho cây trồng. Sử dụng loại đất phù hợp với từng loại cây để đảm bảo cây có môi trường sinh trưởng tốt nhất. Đất cần có khả năng thoát nước tốt và giàu dinh dưỡng. Bạn có thể mua các loại đất chuyên dụng cho cây trồng trong nhà từ các cửa hàng cây cảnh hoặc tự pha trộn đất bằng các thành phần như đất thịt, phân trùn quế, và cát.</p>
    </li>
    <li>
        <strong>Cắt tỉa và chăm sóc</strong>
        <p>Cắt tỉa và chăm sóc định kỳ giúp cây luôn tươi tốt và tránh được các vấn đề về bệnh tật hay sâu bệnh. Hãy thường xuyên kiểm tra cây để phát hiện sớm các dấu hiệu bệnh tật như lá vàng, lá khô, hay cây còi cọc. Loại bỏ các lá và cành bị hư hại để cây tập trung dinh dưỡng vào các phần khỏe mạnh. Ngoài ra, bạn cũng nên lau lá cây định kỳ để loại bỏ bụi bẩn, giúp cây hấp thụ ánh sáng tốt hơn.</p>
    </li>
    <li>
        <strong>Chọn cây phù hợp</strong>
        <p>Mỗi loại cây cảnh đều có yêu cầu chăm sóc khác nhau. Việc chọn cây phù hợp với điều kiện ánh sáng, nhiệt độ, và độ ẩm trong nhà của bạn là yếu tố quan trọng giúp cây phát triển tốt nhất. Dưới đây là một số loại cây phổ biến và dễ chăm sóc cho người mới bắt đầu:</p>
        <ul>
            <li>Cây lưỡi hổ (Sansevieria): Cây này chịu được ánh sáng yếu và không cần tưới nước thường xuyên.</li>
            <li>Cây kim tiền (Zamioculcas zamiifolia): Cây này cũng ưa ánh sáng gián tiếp và dễ chăm sóc.</li>
            <li>Cây dương xỉ (Nephrolepis exaltata): Cây này thích môi trường ẩm và ánh sáng gián tiếp.</li>
            <li>Cây xương rồng (Cactaceae): Cây này cần ánh sáng trực tiếp và ít nước.</li>
            <li>Cây bàng Singapore (Ficus lyrata): Cây này ưa ánh sáng trực tiếp và nhiệt độ trung bình.</li>
        </ul>
    </li>
</ol>

<h2>Kết luận</h2>
<p>Chăm sóc cây trồng trong nhà là một quá trình đòi hỏi sự kiên nhẫn và hiểu biết về nhu cầu của từng loại cây. Bằng cách chú ý đến các yếu tố như ánh sáng, nước, độ ẩm, nhiệt độ, dinh dưỡng, đất, và chăm sóc định kỳ, bạn sẽ giúp cây trồng trong nhà luôn xanh tốt và phát triển khỏe mạnh. Không chỉ làm đẹp không gian sống, cây trồng còn mang lại nhiều lợi ích cho sức khỏe và tinh thần, giúp bạn cảm thấy thoải mái và thư giãn hơn trong cuộc sống hàng ngày.</p>
        `,
        image: '/img/news/yeu-to-giup-cay-canh-trong-nha-xanh-tot.jpg'
    },
    {
        _id: '3',
        title: '8 yếu tố giúp cây trồng trong nhà luôn xanh tốt',
        summary: 'Trong thời đại hiện nay, cây trồng trong nhà...',
        content: `
            <p>Nội dung chi tiết của bài viết 2, có thể viết riêng cho từng bài...</p>
            <h3>Yếu tố 1: Ánh sáng</h3>
            <p>Cây cần ánh sáng để quang hợp...</p>
            <h3>Yếu tố 2: Độ ẩm</h3>
            <p>Độ ẩm cũng rất quan trọng...</p>
        `,
        image: '/img/news/yeu-to-giup-cay-canh-trong-nha-xanh-tot.jpg'
    },
    {
        _id: '3',
        title: '8 yếu tố giúp cây trồng trong nhà luôn xanh tốt',
        summary: 'Trong thời đại hiện nay, cây trồng trong nhà...',
        content: `
            <p>Nội dung chi tiết của bài viết 2, có thể viết riêng cho từng bài...</p>
            <h3>Yếu tố 1: Ánh sáng</h3>
            <p>Cây cần ánh sáng để quang hợp...</p>
            <h3>Yếu tố 2: Độ ẩm</h3>
            <p>Độ ẩm cũng rất quan trọng...</p>
        `,
        image: '/img/news/yeu-to-giup-cay-canh-trong-nha-xanh-tot.jpg'
    },
    // Thêm nhiều bài viết khác...
];

module.exports = articles;
