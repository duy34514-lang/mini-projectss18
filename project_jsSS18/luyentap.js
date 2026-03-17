let upId = 27;
let produck = [
    {
        id: upId,
        name: "bánh mì",
        produckCategory: "Thực phẩm",
        price: 100000,
        quantity: 2,
        painted: "là một món ăn cực ngon"

    }
] ;
localStorage.getItem("produckList", stringify(produck));
const renderProduckList = () => {
    let data = JSON.parse(localStorage.getItem("produckList")) || [] ;
    let rowListProduck = document.querySelector("#produckListRender");
    let render = data.map((p) => {
        return `
            <tr>
                <td>26</td>
                <td>Bánh mì</td>
                <td class="">Thực phẩm</td>
                <td class="price">1000000</td>
                <td class="quantity">1</td>
                <td class="description">khong có mô tả</td>
                <td class="action-buttons"><button class="btn-edit" onclick="handlEdit(${p.id})">Sửa</button><button class="btn-delete" onclick="handlDelete(${p.id})">Xóa</button></td>
            </tr>`;
    });
}
renderProduckList();