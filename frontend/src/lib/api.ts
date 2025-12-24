const API_BASE_URL = "http://localhost:8080/api";

export interface ApiResponse<T> {
  success: boolean;
  error?: string;
  data?: T;
}

export interface TreeData {
  value: number;
  left: TreeData | null;
  right: TreeData | null;
}

export interface TraversalData {
  inorder: number[];
  preorder: number[];
  postorder: number[];
  height: number;
}

export const api = {
  async insert(value: number): Promise<{ success: boolean; tree: TreeData | null }> {
    const response = await fetch(`${API_BASE_URL}/insert`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: value.toString(),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: data.success, tree: data.tree };
  },

  async delete(value: number): Promise<{ success: boolean; tree: TreeData | null }> {
    const response = await fetch(`${API_BASE_URL}/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: value.toString(),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: data.success, tree: data.tree };
  },

  async search(value: number): Promise<{ success: boolean; found: boolean }> {
    const response = await fetch(`${API_BASE_URL}/search`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: value.toString(),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: data.success, found: data.found };
  },

  async getTree(): Promise<{ success: boolean; tree: TreeData | null }> {
    const response = await fetch(`${API_BASE_URL}/tree`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: data.success, tree: data.tree };
  },

  async getTraversal(): Promise<{ success: boolean } & TraversalData> {
    const response = await fetch(`${API_BASE_URL}/traversal`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return {
      success: data.success,
      inorder: data.inorder,
      preorder: data.preorder,
      postorder: data.postorder,
      height: data.height,
    };
  },

  async clear(): Promise<{ success: boolean; tree: TreeData | null }> {
    const response = await fetch(`${API_BASE_URL}/clear`, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { success: data.success, tree: data.tree };
  },
};
