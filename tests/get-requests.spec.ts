import { expect } from "../utils/custom-exptect";
import { test } from "../utils/fixtures";

test.describe("Individual GET endpoints", () => {
    test("GET /api/pettypes returns a list of all pet types", async ({ api }) => {
        const petTypesResponse = await api
            .path("/pettypes")
            .getRequest(200);
        await expect(petTypesResponse).shouldMatchSchema("pettypes", "GET_pettypes");
    });

    test("GET /api/vets returns a list of all vets", async ({ api }) => {
        const vetsResponse = await api
            .path("/vets")
            .getRequest(200);
        await expect(vetsResponse).shouldMatchSchema("vets", "GET_vets");
    });

    test("GET /api/owners returns a list of all owners", async ({ api }) => {
        const ownersResponse = await api
            .path("/owners")
            .getRequest(200);
        await expect(ownersResponse).shouldMatchSchema("owners", "GET_owners");
    });

    test("GET /api/pets returns a list of all pets", async ({ api }) => {
        const petsResponse = await api
            .path("/pets")
            .getRequest(200);
        await expect(petsResponse).shouldMatchSchema("pets", "GET_pets");
    });

    test("GET /api/specialties returns a list of all specialties", async ({ api }) => {
        const specialtiesResponse = await api
            .path("/specialties")
            .getRequest(200);
        await expect(specialtiesResponse).shouldMatchSchema("specialties", "GET_specialties");
    });

    test("GET /api/visits returns a list of all visits", async ({ api }) => {
        const visitsResponse = await api
            .path("/visits")
            .getRequest(200);
        await expect(visitsResponse).shouldMatchSchema("visits", "GET_visits");
    });
});

test.describe("A sequence of GET endpoints", () => {
    test("GET /api/pettypes/{petTypeId} returns a pet type by ID", async ({ api }) => {
        const petTypesResponse = await api
            .path("/pettypes")
            .getRequest(200);
        await expect(petTypesResponse).shouldMatchSchema("pettypes", "GET_pettypes");

        const firstPetType = petTypesResponse[0];
        const petTypeByIdResponse = await api
            .path(`/pettypes/${firstPetType.id}`)
            .getRequest(200);
        await expect(petTypeByIdResponse).shouldMatchSchema("pettypes", "GET_pettypes_id");
        expect(petTypeByIdResponse).shouldEqual(firstPetType);
    });

    test("GET /api/vets/{vetId} returns a vet by ID", async ({ api }) => {
        const vetsResponse = await api
            .path("/vets")
            .getRequest(200);
        await expect(vetsResponse).shouldMatchSchema("vets", "GET_vets");

        const firstVet = vetsResponse[0];
        const vetByIdResponse = await api
            .path(`/vets/${firstVet.id}`)
            .getRequest(200);
        await expect(vetByIdResponse).shouldMatchSchema("vets", "GET_vets_id");
        expect(vetByIdResponse).shouldEqual(firstVet);
    });

    test("GET /api/owners/{ownerId} returns an owner by ID", async ({ api }) => {
        const ownersResponse = await api
            .path("/owners")
            .getRequest(200);
        await expect(ownersResponse).shouldMatchSchema("owners", "GET_owners");

        const firstOwner = ownersResponse[0];
        const ownerByIdResponse = await api
            .path(`/owners/${firstOwner.id}`)
            .getRequest(200);
        await expect(ownerByIdResponse).shouldMatchSchema("owners", "GET_owners_id");
        expect(ownerByIdResponse).shouldEqual(firstOwner);
    });

    test("GET /api/pets/{petId} returns a pet by ID", async ({ api }) => {
        const petsResponse = await api
            .path("/pets")
            .getRequest(200);
        await expect(petsResponse).shouldMatchSchema("pets", "GET_pets");

        const firstPet = petsResponse[0];
        const petByIdResponse = await api
            .path(`/pets/${firstPet.id}`)
            .getRequest(200);
        await expect(petByIdResponse).shouldMatchSchema("pets", "GET_pets_id");
        expect(petByIdResponse).shouldEqual(firstPet);
    });

    test("GET /api/specialties/{specialtyId} returns a specialty by ID", async ({ api }) => {
        const specialtiesResponse = await api
            .path("/specialties")
            .getRequest(200);
        await expect(specialtiesResponse).shouldMatchSchema("specialties", "GET_specialties");

        const firstSpecialty = specialtiesResponse[0];
        const specialtyByIdResponse = await api
            .path(`/specialties/${firstSpecialty.id}`)
            .getRequest(200);
        await expect(specialtyByIdResponse).shouldMatchSchema("specialties", "GET_specialties_id");
        expect(specialtyByIdResponse).shouldEqual(firstSpecialty);
    });

    test("GET /api/visits/{visitId} returns a visit by ID", async ({ api }) => {
        const visitsResponse = await api
            .path("/visits")
            .getRequest(200);
        await expect(visitsResponse).shouldMatchSchema("visits", "GET_visits");

        const firstVisit = visitsResponse[0];
        const visitByIdResponse = await api
            .path(`/visits/${firstVisit.id}`)
            .getRequest(200);
        await expect(visitByIdResponse).shouldMatchSchema("visits", "GET_visits_id");
        expect(visitByIdResponse).shouldEqual(firstVisit);
    });
});
