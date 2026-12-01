// Initial event setup
document.getElementById("save").addEventListener("click", saveState);
document.getElementById("load").addEventListener("click", loadState);
document.getElementById("clear").addEventListener("click", clearState);

loadState();

// saves whatever is in the creature name and power inputs. There is no validation checking 
function saveState()
{
    let creatureName = document.getElementById("creatureName").value;
    let powerLevel = document.getElementById("power").value;

    let creatureToSave = {name: creatureName, power: powerLevel}

    localStorage.setItem("creatureKey", JSON.stringify(creatureToSave));

    displayMessage(`Saved: ${creatureName} with a power level of ${powerLevel}`);
}

// loads state by getting saved creature. Displays a message if there is no saved creature
function loadState()
{
    let loadedCreatureObj = JSON.parse(localStorage.getItem("creatureKey"));

    if (loadedCreatureObj != null)
    {
        let loadedCreatureName = loadedCreatureObj.name
        let loadedCreatureValue = loadedCreatureObj.power;

        document.getElementById("creatureName").value = loadedCreatureName;
        document.getElementById("power").value = loadedCreatureValue;

        displayMessage(`Loaded: ${loadedCreatureName} with a power level of ${loadedCreatureValue}`);
    }
    else
    {
        displayMessage("There is nothing to load");
    }
}

// clears the state but first loads whats available to display a message of what was cleared
function clearState()
{
    let loadedCreatureObj = JSON.parse(localStorage.getItem("creatureKey"));

    if (loadedCreatureObj != null)
    {
        let loadedCreatureName = loadedCreatureObj.name
        let loadedCreatureValue = loadedCreatureObj.power;

        displayMessage(`Cleared: ${loadedCreatureName} with a power level of ${loadedCreatureValue}`);
    }
    else
    {
        displayMessage("There is nothing to clear");
    }

    localStorage.removeItem("creatureKey");
}

// just displays messages
function displayMessage(message)
{
    document.getElementById("message").innerHTML = message;
}

/*Questions: (I don't know if you wanted responses to these)
    1. They get discarded from memory and will be instantiated again as if the page was closed and reopened.
    2. localStorage saves the data that was set and application memory only saves data at runtime and gets discarded when the tab is closed.
    3. It just wouldn't work, you can't load data before saving and you can't save unloaded data. So they are seperate since they do seperate things.
    4. Stringify converts a json object to a string that can be saved and parse translates a string back to a object.
    5. The application would recieve an error if attempting to display data that doesn't exist.
*/