let list = [
    { id: "P001", name: "Pikachu", type: "Electric", level: 99, hp: 60 },
    { id: "P002", name: "Charmander", type: "Fire", level: 90, hp: 70 },
    { id: "P003", name: "Squirtle", type: "Water", level: 70, hp: 65 },
    { id: "P004", name: "Bulbasaur", type: "Grass", level: 72, hp: 85 }
];

let choice = 0;

const validTypes = ["Electric", "Fire", "Water", "Grass", "Psychic", "Normal"];

// case 2
function add(list, pokemon) {
    const id = pokemon.id;
    const name = pokemon.name;
    const type = pokemon.type;
    const level = pokemon.level;
    const hp = pokemon.hp;

    const idExists = list.some(w => w.id ===id);
    if (idExists) {
        console.log("ID chiến binh đã tồn tại trong guild");
        return;
    }

    const nameExists = list.some(k => k.name.toLowerCase() === name.toLowerCase());
    if (nameExists) {
        console.log("Tên Pokemon đã có trong đội");
        return;
    }

    if (typeof level !== "number" || level < 1 || level > 100) {
        console.log("Cấp độ phải là số nguyên từ 1 đến 100");
        return;
    }

    if (typeof hp !== "number" || hp <= 0) {
        console.log("HP phải là số và lớn hơn 0");
        return;
    }

    if (!validTypes.includes(type)) {
        console.log("Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'");
        return;
    }

    list.push(pokemon);
    console.log(`Đã thêm Pokemon: ${name} vào đội hìn`);
}
// case 3
function dele() {
    let deleName = prompt("Nhập tên của Pokemon muốn xóa:");
    if (!deleName);

    let index = list.findIndex(w => w.name.toLowerCase() === deleName.toLowerCase());

    if (index === -1) {
        console.log(`Pokemon ${deleName} không có trong đội`);
        return;
    }

    let confirmDe = prompt("Bạn có chắc chắc chắn muốn xóa không? (yes/no):");

    if (confirmDe.toLowerCase() === "yes") {
        list.splice(index, 1);
        console.log(`Đã xóa Pokemon ${deleName} thành công!`);
    } else {
        console.log("Đã hủy thao tác xóa.");
    }
}
// case 4
function watch() {
    list.sort((a, b) => b.level - a.level);
    list.forEach(k => {
        console.log(`[${k.id}] | ${k.name} | ${k.type} | Level: ${k.level} | HP: ${k.hp}`);
    });
}
// case 5
function update() {
    let updateName = prompt("Nhập tên Pokemon bạn muốn cập nhật:");

    let pokemon = list.find(k => k.name.toLowerCase() === updateName.toLowerCase());

    if (!pokemon) {
        console.log(`Pokemon ${updateName} không có trong đội`);
        return;
    }

    let newLevel = +prompt("Nhập level mới:", pokemon.level);
    let newHp = +prompt("Nhập HP mới:", pokemon.hp);

    if (isNaN(newLevel) || newLevel < 1 || newLevel > 100) {
        console.log("Cấp độ phải là số nguyên từ 1 đến 100");
        return;
    }

    if (isNaN(newHp) || newHp <= 0) {
        console.log("HP phải là số và lớn hơn 0");
        return;
    }

    pokemon.level = newLevel;
    pokemon.hp = newHp;

    console.log(`Đã cập nhật Pokémon: ${updateName}`);
}

// case 6
function searchPokemon() {
    let key = prompt("Nhập tên Pokémon muốn tìm:");
    if (!key) return;

    let result = list.filter(e => e.name.toLowerCase().includes(key.toLowerCase()));

    if (result.length === 0) {
        console.log(`Không tìm thấy Pokémon nào có tên ${key}.`);
    } else {
        result.forEach(p => {
            console.log(`Pokémon tìm thấy: ${p.name}, Hệ: ${p.type}, Cấp: ${p.level}, HP: ${p.hp}`);
        });
    }
}

// case 7
function filter() {
    let type = prompt("Nhập hệ muốn lọc:");

    if (!validTypes.includes(type)) {
        console.log("Hệ không hợp lệ");
        return;
    }

    let result =list.filter(e => e.type === type);

    if (result.length === 0) {
        console.log(`Hiện tại đội chưa có Pokemon hệ ${type}`);
    } else {
        result.forEach(p => {
            console.log(`${p.name} | Level: ${p.level} | HP: ${p.hp}`);
        });
    }
}

// case 8
function sum(){
    let sumLevel = 0;
    let sumHp = 0;

    for (let i = 0; i < list.length; i++) {
        sumLevel += list[i].level;
        sumHp += list[i].hp;
    }

    console.log(`Tổng sức mạnh đội hình hiện tại: Tổng level: ${sumLevel} Tổng HP: ${sumHp}`);
}

// case 9
function sortTeam() {
    let option = prompt("1. Tăng dần 2. Giảm dần");

    if (option === "1") {
        list.sort((a, b) => a.level - b.level);
        console.log("Danh sách Pokémon tăng dần theo level:");
        console.table(list);
    } else if (option === "2") {
        list.sort((a, b) => b.level - a.level);
        console.log("Danh sách Pokémon giảm dần theo level:");
        console.table(list);
    } else {
        console.log("Lựa chọn không hợp lệ.");
    }
}

do {
    choice = +prompt(`
        1.Khởi tạo đội hình
        2.Thêm Pokémon
        3.Xóa Pokémon
        4.Hiển thị danh sách đội hình
        5.Cập nhật thông tin Pokémon
        6.Tìm Pokémon
        7.Lọc Pokémon theo hệ
        8.Tính tổng sức mạnh đội hình
        9.Sắp xếp đội hình theo cấp độ
        10.Kiểm tra độ cân bằng đội hình theo hệ
        0.Thoát
    `);

    switch (choice) {
        case 1:{
          console.log("Đội hình đã được khởi tạo");
          break;
        }  
        case 2:
            let id = prompt("Nhập ID:");
            let name = prompt("Nhập tên:");
            let type = prompt("Nhập hệ:");
            let level = +prompt("Nhập level:");
            let hp = +prompt("Nhập HP:");
            add(list, { id, name, type, level, hp });
            break;

        case 3:
            dele();
            break;

        case 4:
            watch();
            break;

        case 5:
            update();
            break;

        case 6:
            searchPokemon();
            break;

        case 7:
            filter();
            break;

        case 8:
            sum();
            break;

        case 9:
            sortTeam();
            break;

        case 10:
            break;

        case 0:
            break;
    }

} while (choice !== 0);