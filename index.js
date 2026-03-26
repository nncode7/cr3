
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function renderHealthBar(current, max, length = 20) {
    const percentage = (current / max) * 100;
    const filled = Math.round((current / max) * length);
    const empty = length - filled;
    
    let bar = '[';
    for (let i = 0; i < filled; i++) bar += '█';
    for (let i = 0; i < empty; i++) bar += '░';
    bar += ']';
    
    return `${bar} ${current}/${max} (${percentage.toFixed(1)}%)`;
}


function renderBattleStatus(hero, enemy) {
    console.clear();
    console.log('='.repeat(50));
    console.log('БИТВА ГЕРОЯ С МОНСТРОМ');
    console.log('='.repeat(50));
    console.log('\n' + '─'.repeat(50));
    
    console.log(`\n⚔️  ГЕРОЙ: ${hero.name}`);
    console.log(`❤️  Здоровье: ${renderHealthBar(hero.health, hero.maxHealth)}`);
    console.log(`🗡️  Атака: ${hero.attack}  🛡️  Защита: ${hero.defense}`);
    console.log(`⭐ Зелья здоровья: ${hero.potions}`);
    
    console.log('\n' + '─'.repeat(25) + ' VS ' + '─'.repeat(25));
    
    console.log(`\n👹 ВРАГ: ${enemy.name}`);
    console.log(`❤️  Здоровье: ${renderHealthBar(enemy.health, enemy.maxHealth)}`);
    console.log(`🗡️  Атака: ${enemy.attack}  🛡️  Защита: ${enemy.defense}`);
    
    console.log('\n' + '─'.repeat(50));
}


const hero = {
    name: "Рыцарь Артур",
    health: 100,
    maxHealth: 100,
    attack: 15,
    defense: 5,
    potions: 2,
    isDefending: false,
    
 
    attackEnemy: function(enemy) {
        let baseDamage = this.attack;
        let damage = baseDamage;
        let message = "";
        
     
        damage = getRandomNumber(this.attack - 2, this.attack + 2);
        
      
        if (Math.random() < 0.2) {
            const critMultiplier = getRandomNumber(15, 20) / 10; // 1.5x - 2x
            damage = Math.round(damage * critMultiplier);
            message = `⚡ КРИТИЧЕСКИЙ УДАР! (x${critMultiplier.toFixed(1)})`;
        }
        
     
        if (Math.random() < 0.1) {
            damage = 0;
            message = "💨 ПРОМАХ!";
        }
        
  
        if (enemy.isDefending) {
            damage = Math.max(0, Math.round(damage * 0.5));
            if (damage > 0) {
                message += damage === 0 ? "" : `\n🛡️  Враг защищается! Урон уменьшен вдвое.`;
            }
        }
        
     
        damage = Math.max(0, damage - enemy.defense);
        
       
        enemy.health -= damage;
        
        console.log(`\n🗡️  ${this.name} атакует ${enemy.name}!`);
        if (message) console.log(message);
        console.log(`💥 Нанесено урона: ${damage}`);
        console.log(`❤️  У ${enemy.name} осталось здоровья: ${Math.max(0, enemy.health)}`);
        
        return damage;
    },
    

    defend: function() {
        this.isDefending = true;
        console.log(`\n🛡️  ${this.name} встает в защитную стойку. Следующая атака врага будет слабее.`);
        return 0;
    },
    
 
    usePotion: function() {
        if (this.potions > 0) {
            const healAmount = getRandomNumber(20, 30);
            this.health = Math.min(this.maxHealth, this.health + healAmount);
            this.potions--;
            console.log(`\n🧪 ${this.name} выпивает зелье здоровья!`);
            console.log(`❤️  Восстановлено: +${healAmount} здоровья`);
            console.log(`❤️  Текущее здоровье: ${this.health}`);
            console.log(`🧪 Осталось зелий: ${this.potions}`);
            return healAmount;
        } else {
            console.log(`\n❌ У ${this.name} не осталось зелий!`);
            return 0;
        }
    },
    

    resetDefense: function() {
        this.isDefending = false;
    }
};


const enemies = [
    {
        name: "Гоблин Разоритель",
        health: 60,
        maxHealth: 60,
        attack: 12,
        defense: 2,
        isDefending: false
    },
    {
        name: "Орк Варвар",
        health: 90,
        maxHealth: 90,
        attack: 18,
        defense: 4,
        isDefending: false
    },
    {
        name: "Скелет-Воин",
        health: 50,
        maxHealth: 50,
        attack: 14,
        defense: 3,
        isDefending: false
    },
    {
        name: "Тролль-Берсерк",
        health: 120,
        maxHealth: 120,
        attack: 20,
        defense: 6,
        isDefending: false
    }
];


// Основная логика игры

function startBattle() {
    console.log("🎮 НАЧАЛО ИГРЫ: БИТВА ГЕРОЯ С МОНСТРАМИ");
    console.log("=".repeat(50));
    
    let currentEnemyIndex = 0;
    let round = 1;
    

    while (currentEnemyIndex < enemies.length && hero.health > 0) {
        const enemy = {...enemies[currentEnemyIndex]}; 
        let battleRound = 1;
        
        console.log(`\n⚔️  БОЙ ${currentEnemyIndex + 1}/${enemies.length}: ${hero.name} vs ${enemy.name}`);
        console.log('─'.repeat(50));
        

        while (hero.health > 0 && enemy.health > 0) {
            console.log(`\n🔔 РАУНД ${battleRound++}`);
            console.log('─'.repeat(30));
            
          
            renderBattleStatus(hero, enemy);
            
   
            let validChoice = false;
            let playerDamage = 0;
            
            while (!validChoice) {
                const choice = prompt(
                    "Выберите действие:\n" +
                    "1 - Атаковать 🗡️\n" +
                    "2 - Защищаться 🛡️\n" +
                    "3 - Выпить зелье 🧪\n" +
                    "Введите номер действия:"
                );
                
                switch (choice) {
                    case '1':
                        playerDamage = hero.attackEnemy(enemy);
                        validChoice = true;
                        break;
                    case '2':
                        hero.defend();
                        validChoice = true;
                        break;
                    case '3':
                        const healAmount = hero.usePotion();
                        if (healAmount > 0) validChoice = true;
                        break;
                    default:
                        alert("❌ Неверный выбор. Попробуйте снова.");
                }
            }
            
         
            if (enemy.health <= 0) {
                console.log(`\n🎉 ${hero.name} ПОБЕДИЛ ${enemy.name.toUpperCase()}!`);
                
            
                const healAfterBattle = getRandomNumber(15, 25);
                hero.health = Math.min(hero.maxHealth, hero.health + healAfterBattle);
                hero.potions += 1; 
                
                console.log(`❤️  После боя герой восстанавливает ${healAfterBattle} здоровья`);
                console.log(`🧪 Получено зелье в награду! Теперь зелий: ${hero.potions}`);
                
                currentEnemyIndex++;
                
                if (currentEnemyIndex < enemies.length) {
                    console.log(`\n⚠️  Приготовьтесь! Следующий враг: ${enemies[currentEnemyIndex].name}`);
                    const continueGame = confirm("Перейти к следующему врагу?");
                    if (!continueGame) {
                        console.log("🏁 Игра завершена игроком.");
                        return;
                    }
                }
                break;
            }
            
        
            if (playerDamage > 0 || hero.isDefending) {
                console.log('\n' + '─'.repeat(30));
                console.log(`👹 ХОД ВРАГА: ${enemy.name}`);
                
              
                if (Math.random() < 0.3 && enemy.health < enemy.maxHealth * 0.5) {
                    enemy.isDefending = true;
                    console.log(`🛡️  ${enemy.name} принимает защитную стойку!`);
                } else {
                    enemy.isDefending = false;
                    let enemyDamage = getRandomNumber(enemy.attack - 2, enemy.attack + 2);
                    
                    
                    if (hero.isDefending) {
                        enemyDamage = Math.round(enemyDamage * 0.5);
                        console.log(`🛡️  ${hero.name} защищается! Урон уменьшен вдвое.`);
                    }
                    
           
                    enemyDamage = Math.max(0, enemyDamage - hero.defense);
                    
                    hero.health -= enemyDamage;
                    
                    console.log(`🗡️  ${enemy.name} атакует ${hero.name}!`);
                    console.log(`💥 Нанесено урона: ${enemyDamage}`);
                    console.log(`❤️  У ${hero.name} осталось здоровья: ${Math.max(0, hero.health)}`);
                }
            }
            
         
            hero.resetDefense();
            enemy.isDefending = false;
          
            if (hero.health > 0 && enemy.health > 0) {
                setTimeout(() => {
                    console.log("\n⏳ Подготовка к следующему раунду...");
                }, 1000);
            }
        }
        
      
        if (hero.health <= 0) {
            console.log(`\n💀 ${hero.name} ПОГИБ В БОЮ С ${enemy.name.toUpperCase()}!`);
            console.log(`🏁 Игра окончена. Побеждено врагов: ${currentEnemyIndex}`);
            break;
        }
        
        round++;
    }
    
    // Итог игры
    console.log('\n' + '='.repeat(50));
    console.log("🎮 ИТОГ ИГРЫ");
    console.log('='.repeat(50));
    
    if (hero.health > 0 && currentEnemyIndex >= enemies.length) {
        console.log(`🏆 ПОБЕДА! ${hero.name} победил всех врагов!`);
        console.log(`❤️  Осталось здоровья: ${hero.health}`);
        console.log(`🧪 Осталось зелий: ${hero.potions}`);
    } else if (hero.health > 0) {
        console.log(`🏁 Игра завершена. Побеждено врагов: ${currentEnemyIndex}`);
    }
    
    console.log('='.repeat(50));
}


function startSimpleBattle() {
    console.log("🎮 УПРОЩЕННАЯ ВЕРСИЯ ДЛЯ ТЕСТИРОВАНИЯ В КОНСОЛИ");
    console.log("=".repeat(50));
    
 
    const testEnemy = {...enemies[0]};
    
    let battleRound = 1;
    
    console.log(`\n⚔️  ТЕСТОВЫЙ БОЙ: ${hero.name} vs ${testEnemy.name}`);
    console.log('─'.repeat(50));
 
    while (hero.health > 0 && testEnemy.health > 0) {
        console.log(`\n🔔 РАУНД ${battleRound++}`);
        console.log('─'.repeat(30));
        
 
        renderBattleStatus(hero, testEnemy);
        
     
        console.log(`\n🎮 ХОД ИГРОКА: ${hero.name} выбирает атаку`);
        hero.attackEnemy(testEnemy);
        

        if (testEnemy.health <= 0) {
            console.log(`\n🎉 ${hero.name} ПОБЕДИЛ ${testEnemy.name.toUpperCase()}!`);
            console.log(`❤️  Осталось здоровья у героя: ${hero.health}`);
            break;
        }
        

        console.log('\n' + '─'.repeat(30));
        console.log(`👹 ХОД ВРАГА: ${testEnemy.name}`);
    
        if (Math.random() < 0.3 && testEnemy.health < testEnemy.maxHealth * 0.5) {
            testEnemy.isDefending = true;
            console.log(`🛡️  ${testEnemy.name} принимает защитную стойку!`);
        } else {
            testEnemy.isDefending = false;
            let enemyDamage = getRandomNumber(testEnemy.attack - 2, testEnemy.attack + 2);
            
            if (hero.isDefending) {
                enemyDamage = Math.round(enemyDamage * 0.5);
                console.log(`🛡️  ${hero.name} защищается! Урон уменьшен вдвое.`);
            }
            
            enemyDamage = Math.max(0, enemyDamage - hero.defense);
            hero.health -= enemyDamage;
            
            console.log(`🗡️  ${testEnemy.name} атакует ${hero.name}!`);
            console.log(`💥 Нанесено урона: ${enemyDamage}`);
            console.log(`❤️  У ${hero.name} осталось здоровья: ${Math.max(0, hero.health)}`);
        }
        

        hero.resetDefense();
        testEnemy.isDefending = false;
        
      
        if (hero.health <= 0) {
            console.log(`\n💀 ${hero.name} ПОГИБ В БОЮ С ${testEnemy.name.toUpperCase()}!`);
            break;
        }
    }
    
    console.log('\n' + '='.repeat(50));
    console.log("🎮 ИГРА ОКОНЧЕНА");
    console.log('='.repeat(50));
}


startSimpleBattle();